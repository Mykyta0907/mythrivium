import { nameItems } from "@/shared/config/constants";


function getNextPage(currentPage: string) {
  const currentIndex = nameItems.indexOf(currentPage);
  if (currentIndex === -1) return null;
  return nameItems[(currentIndex + 1) % nameItems.length];
}

function getPrevPage(currentPage: string) {
  const currentIndex = nameItems.indexOf(currentPage);
  if (currentIndex === -1) return null;
  return nameItems[(currentIndex - 1 + nameItems.length) % nameItems.length];
}


export {
  getNextPage,
  getPrevPage,
};