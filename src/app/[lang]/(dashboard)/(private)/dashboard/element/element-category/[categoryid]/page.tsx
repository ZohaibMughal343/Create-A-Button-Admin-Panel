import EditElementCategory from '@/views/apps/elements/category/edit/editElementCategory';

const EditElementCategoryPage = ({ params }: { params: { categoryid: string } }) => {
  return (
    <div>
      <EditElementCategory id={params.categoryid} />
    </div>
  );
};

export default EditElementCategoryPage;
