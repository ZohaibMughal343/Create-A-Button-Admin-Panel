import EditFont from '@/views/apps/fonts/edit/editFont';

const EditFontPage = ({ params }: { params: { fontid: string } }) => {
  return (
    <div>
      <EditFont id={params.fontid} />
    </div>
  );
};

export default EditFontPage;
