import ImagesFilters from "../../filters/components/ImagesFilters";
import { useImageFilters } from "../../filters/hooks/useImageFilters";
import { useImagesData } from "../hooks/useImagesData";
import ImageCard from "./ImageCard";

const ImagesList = () => {
  const { images, loading, errorMessage } = useImagesData();

  const { 
      filters, 
      filteredImages, 
      addTagFilter, 
      removeTagFilter, 
      updateFilter, 
      resetFilters 
    } = useImageFilters(images);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4"> 
      { errorMessage &&
        <div className="alert alert-danger mb-4" role="alert">
          { errorMessage }
        </div>
      }
      <div className="row">
        <div className="col-lg-3 mb-4">
          <ImagesFilters 
            filters={filters}
            onUpdate={updateFilter}
            onRemoveTag={removeTagFilter}
            onReset={resetFilters}
          />
        </div>
        <div className="col-lg-9">
          <h4 className="mb-3">Results ({filteredImages.length})</h4>
          <div className="images-list mt-5 w-100 row">
            {filteredImages.length === 0 ? (
                <div className="col-12 text-center py-5 bg-light rounded text-muted">
                    <h5>No images found</h5>
                    <p className="mb-0">Try adjusting your filters.</p>
                </div>
            ) : (
                filteredImages.map((item) => (
                  <div key={`${item.id}-wrapper`} className="col-12 col-md-6 col-xl-4 mb-4">
                    <ImageCard
                      key={`${item.id}-imageCard`}
                      image={item}
                      onTagClick={addTagFilter}
                    />
                  </div>
                ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ImagesList
