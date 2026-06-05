import React from "react";
import PageTransition from "../../Components/UserComponents/PageTransition";
import SearchResult from "../../Components/UserComponents/HomeComponent/SearchResult";

function SearchPage() {
  return (
    <PageTransition>
      <div>
        <SearchResult />
      </div>
    </PageTransition>
  );
}

export default SearchPage;
