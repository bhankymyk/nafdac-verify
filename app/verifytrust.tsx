import { NafdacProduct } from './types';

export const verifyProduct = async (registrationNumber: string): Promise<NafdacProduct> => {
  const nafdac = encodeURIComponent(registrationNumber.trim());
  const response = await fetch(`/api/verify/${nafdac}`, { method: 'GET' });
  const data = await response.json();

  if (response.status === 404) {
    return {
      registrationNumber: registrationNumber.trim(),
      productName: 'Not found',
      manufacturer: '-',
      expiryDate: '-',
      approvalDate: '-',
      category: '-',
      status: 'failed',
      errorCode: data?.code || 'NOT_FOUND',
      errorMessage: data?.message || 'Product not found for this NAFDAC number'
    };
  }

  if (!response.ok) {
    return {
      registrationNumber: registrationNumber.trim(),
      productName: 'Lookup failed',
      manufacturer: '-',
      expiryDate: '-',
      approvalDate: '-',
      category: '-',
      status: 'failed',
      errorCode: data?.code || `HTTP_${response.status}`,
      errorMessage: data?.message || `Failed to verify product (${response.status} ${response.statusText})`
    };
  }

  if (!data.ok || !data.product) {
    return {
      registrationNumber: registrationNumber.trim(),
      productName: 'Not found',
      manufacturer: '-',
      expiryDate: '-',
      approvalDate: '-',
      category: '-',
      status: 'failed',
      errorCode: data?.code || 'NOT_FOUND',
      errorMessage: data?.message || 'Product not found for this NAFDAC number'
    };
  }

  const product = data.product;
  return {
    registrationNumber: product.nafdac || registrationNumber.trim(),
    productName: product.name || 'Unknown product',
    manufacturer: product.manufacturer || '-',
    expiryDate: product.expiryDate || '-',
    approvalDate: product.approvedDate || '-',
    category: product.category || '-',
    status: 'verified'
  };
};

export const verifyBulkProducts = async (registrationNumbers: string[]): Promise<NafdacProduct[]> => {
  const promises: Promise<NafdacProduct>[] = registrationNumbers.map(num =>
    verifyProduct(num).catch((error): NafdacProduct => {
      console.error(`Error verifying ${num}:`, error);
      return {
        registrationNumber: num.trim(),
        productName: 'Lookup failed',
        manufacturer: '-',
        expiryDate: '-',
        approvalDate: '-',
        category: '-',
        status: 'failed',
        errorCode: 'CLIENT_ERROR',
        errorMessage: error instanceof Error ? error.message : 'Unexpected verification error'
      };
    })
  );

  const results = await Promise.all(promises);
  return results;
};
