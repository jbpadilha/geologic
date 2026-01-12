import { useImagesData } from "../hooks/useImagesData";
import ImageCard from "./ImageCard";

const ImagesList = () => {
  const { images, loading, errorMessage } = useImagesData();
  if (loading) {
    return (
      <div className="container mt-4">
        <div className="row">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="col-12 col-sm-6 lg-col-4 col-xl-3 mb-4">
              <div className="card" aria-hidden="true">
                <div className="bg-secondary opacity-25" style={{ height: '300px', width: '100%' }}></div>
                <div className="card-body">
                   <h5 className="card-title placeholder-glow">
                     <span className="placeholder col-6"></span>
                   </h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container"> 
      { errorMessage &&
        <div className="alert alert-danger" role="alert">
          { errorMessage }
        </div>
      }
      <div className="images-list mt-5 w-100 row">
        {images.map((item) => (
          <ImageCard
            key={`${item.id}-imageCard`} 
            image={item}
          />
        ))}
      </div>
    </div>
  )
}

export default ImagesList
