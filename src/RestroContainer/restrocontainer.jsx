import { useState } from "react";
import zomatoMockData from "../mockdata";
import RestroCard from "./restrocard";

const RestroContainer = () => {
  const mockdata = zomatoMockData;
  const [userSearchedValue, setUserSearchedValue] = useState("");
  const [isTopRated, setIsTopRated] = useState(false);

  const userSearchedData = userSearchedValue
    ? mockdata?.sections?.SECTION_SEARCH_RESULT?.filter((item) =>
        item.info.name.toLowerCase().includes(userSearchedValue.toLowerCase())
      )
    : mockdata?.sections?.SECTION_SEARCH_RESULT;

  const filteredData = isTopRated
    ? userSearchedData?.filter(
        (item) => parseInt(item.info.rating.rating_text) >= 4.0
      )
    : userSearchedData;

  return (
    <>
      <div className="restro-container">
        <div className="restro-search">
          <input
            type="text"
            id="restro-search"
            placeholder="Type Restorent Name to Search"
            onChange={(event) => setUserSearchedValue(event.target.value)}
          />

          <button
            onClick={() => {
              setIsTopRated(true);
            }}
          >
            Top Rated Restorents
          </button>

          <button
            onClick={() => {
              setIsTopRated(false);
            }}
          >
            Clear
          </button>
        </div>

        <div className="restro-cards">
          {filteredData?.map((item) => (
            <RestroCard item={item} key={item.info.resId} />
          ))}
        </div>
      </div>
    </>
  );
};

export default RestroContainer;
