import EditShapeCategory from '@/views/apps/shapes/category/edit/editShapeCategory';

const EditShapeCategoryPage = ({ params }: { params: { categoryid: string } }) => {
  return (
    <div>
      <EditShapeCategory id={params.categoryid} />
    </div>
  );
};

export default EditShapeCategoryPage;
