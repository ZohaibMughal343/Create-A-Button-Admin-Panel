import EditProductForm from '@/views/apps/products/edit/EditProductForm';

const AddProduct = ({ params }: { params: { productid: string } }) => {
  return (
    <div>
      <EditProductForm id={params.productid} />
    </div>
  );
};

export default AddProduct;
