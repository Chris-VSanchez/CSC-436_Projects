import "./cardStates.css";

function SkeletonCard({ state, errorMessage })
{
  return(
    <article className = {`pokemon-card skeleton-card ${state}`} aria-hidden = {state === "loading"}>

      <div className = "skeleton-img">
        {errorMessage && (<p className="skeleton-message">{errorMessage}</p>)}
      </div>

      <div className = "skeleton-id"></div>
      <div className = "skeleton-name"></div>

      <div className = "pokemon-types">
        <div className = "skeleton-badge"></div>
        <div className = "skeleton-badge"></div>
      </div>

    </article>
  )
}

export default SkeletonCard;