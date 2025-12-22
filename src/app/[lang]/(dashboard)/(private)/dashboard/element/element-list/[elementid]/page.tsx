import EditElement from '@/views/apps/elements/list/edit/editElement';

const EditElementPage = ({ params }: { params: { elementid: string } }) => {
  return (
    <div>
      <EditElement id={params.elementid} />
    </div>
  );
};

export default EditElementPage;
