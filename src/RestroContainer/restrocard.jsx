const RestroCard = ({ item }) => {
  return (
    <>
      <div className="restro-card">
        <img
          src={item?.info?.o2FeaturedImage.url}
          width="400px"
          height="250px"
        />
        <h1>{item?.info?.name}</h1>
        <p>{item?.info?.cuisine.map((item) => item.name).join(",")}</p>
        <p>{item?.info?.rating.rating_text}</p>
        <p>{item.info.locality.name}</p>
      </div>
    </>
  );
};

export default RestroCard;
