import {nameItems} from "@/constants/constants";


function getNextPage (currentPage) {
    const currentIndex = nameItems.indexOf(currentPage);
    if (currentIndex === -1) return null;
    return nameItems[(currentIndex + 1) % nameItems.length];
}

function getPrevPage (currentPage) {
    const currentIndex = nameItems.indexOf(currentPage);
    if (currentIndex === -1) return null;
    return nameItems[(currentIndex - 1 + nameItems.length) % nameItems.length];
}


export {
    getNextPage,
    getPrevPage,
}