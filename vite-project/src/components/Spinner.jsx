import { ClipLoader } from 'react-spinners';

const Spinner = ({ loading }) => {
  return (
    <div>
      <ClipLoader
        color= "white"
        loading={loading}
        size={25}
        aria-label="Loading Spinner"
      />
    </div>
  );
}

export default Spinner
