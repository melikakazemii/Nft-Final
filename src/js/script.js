import axios from "axios";

const getCreatorById = function (creators, id) {
  return creators.find((creator) => creator.id === id);
};

const renderCollection = function (collection, creator) {
  const html = `
    <article class="flex flex-col gap-4 max-md:not-first:hidden max-lg:nth-[n+3]:hidden">
            <img src="${collection.images[0]}" alt="${collection.name}" class="rounded-20 aspect-square w-full object-cover" />
            <div class="grid grid-cols-3 gap-4">
              <img class="rounded-20  w-full object-cover aspect-square" src="${collection.images[1]}" alt="" />
              <img class="rounded-20 w-full object-cover aspect-square" src="${collection.images[2]}" alt="" />
              <span
                class="rounded-20 font-sapacemono text-22 font-bold bg-action place-items-center text-white flex items-center justify-center"
              >${collection.total_items}+</span>
            </div>
            <div class="flex flex-col gap-2.5">
              <h5 class="font-worksans-sans text-22 font-semibold text-white"> ${collection.name}</h5>
              <div class=" flex gap-3">
                <img src="${creator.image}" alt="${creator.name}" class="size-6 rounded-full" />
                <span class="font-worksans-sans  text-base font-normal text-neutral-200"> ${creator.name}</span>
              </div>
            </div>
          </article>
  `;
  const container = document.getElementById("Collections");
  container.insertAdjacentHTML("beforeend", html);
};
const renderCreator = function (creator) {
  const html = `   <article
            class="font-worksans-sans bg-[#3B3B3B] xl:size-60 rounded-20 bg-secondary relative flex items-center gap-5 p-5 max-xl:nth-[n+7]:hidden max-md:nth-[n+6]:hidden xl:flex-col xl:text-center"
          >
            <span
              class="bg-darkgray text-span font-sapacemono text-center absolute flex items-center justify-center rounded-full text-base size-7.5 left-3 top-3"
            >${creator.id}</span>
            <img
              src="${creator.image}"

              alt="${creator.name}"
              class="size-15  rounded-full  xl:size-30"
            />

            <div class="flex flex-col gap-1.5 w-full min-w-0">
              <h5 class="text-22 font-semibold text-white">${creator.name}</h5>
              <p class="text-span text-base">
                Total Sales:
                <span class="font-monospace text-base text-neutral-200"
                  >${creator.total_sales} ${creator.currency}</span
                >
              </p>
            </div>
          </article>`;
  const container = document.getElementById("creators");
  container.insertAdjacentHTML("beforeend", html);
};
const renderCategory = function (category) {
  const html = `    <article
            class="font-worksans-sans rounded-20 overflow-hidden  bg-[#3B3B3B]"
          >
            <div class="relative aspect-square w-full overflow-hidden xl:h-auto">
              <img src="${category.image}" alt="${category.name}" class=""absolute inset-0 h-full w-full object-cover" />
              <div
                class="absolute inset-0 flex items-center justify-center bg-white/10 backdrop-blur-[15px]"
              >
                <img src="${category.icon}" alt="" class="  h-14 w-14 object-contain" />
              </div>
            </div>
            <h5 class="xl:text-22 px-5 pt-5 pb-6 text-base xl:px-8 text-neutral-100" >${category.name}</h5>
          </article>`;
  const container = document.getElementById("Categories");
  container.insertAdjacentHTML("beforeend", html);
};
const renderNFT = function (nft, creator) {
  const html = `  <article
            class="rounded-20 md:max-xl:[&:nth-child(n+3)]:hidden font-worksans-sans overflow-hidden bg-[#3B3B3B] "
          >
            <img src="${nft.image}" alt="${nft.name}" class="w-full object-cover" />
            <div class=" flex flex-col gap-6   px-8 py-5">
              <h5 class="text-22 font-semibold text-white">${nft.name}</h5>
              <div class="font-sapacemono mt-1.5  flex items-center gap-3">
                <img src="${creator.image}" alt="${creator.name}" class="size-6 rounded-full" /><span class="font-sapacemono text-base text-neutral-100 font-normal">${creator.name}</span>
              </div>

              <div class="font-sapacemono mt-6.25 flex justify-between  ">
                <div class="flex flex-col gap-2">
                  <span class="text-12 font-normal text-span">Price</span
                  ><span class="text-base font-normal text-neutral-200"
                    >${nft.price.amount} ${nft.price.currency} </span
                  >
                </div>
                <div class="flex flex-col gap-2">
                  <span class="text-12 font-normal text-span"
                    >Highest Bid</span
                  ><span class="text-base font-normal text-neutral-200"
                    >${nft.highest_bid.amount} ${nft.highest_bid.currency} </span
                  >
                </div>
              </div>
            </div>
          </article>`;
  const container = document.getElementById("nft");
  container.insertAdjacentHTML("beforeend", html);
};

const renderAllCollections = function (collections, creators) {
  collections.forEach((collection) => {
    const creator = getCreatorById(creators, collection.creator_id);
    renderCollection(collection, creator);
  });
};

const renderAllCreators = function (creators) {
  creators.forEach((creator) => {
    renderCreator(creator);
  });
};

const renderAllCategories = function (categories) {
  categories.forEach((category) => {
    renderCategory(category);
  });
};

const renderAllNFTs = function (nfts, creators) {
  nfts.forEach((nft) => {
    const creator = getCreatorById(creators, nft.creator_id);
    renderNFT(nft, creator);
  });
};

const fetchData = async function () {
  try {
    const response = await axios.get(
      "https://raw.githubusercontent.com/mmhz23/mft-final/refs/heads/main/public/assets/data/data.json",
    );

    const collections = response.data.collections;
    const creators = response.data.creators;
    const categories = response.data.categories;
    const nfts = response.data.nfts;

    renderAllCollections(collections, creators);
    renderAllCreators(creators);
    renderAllCategories(categories);
    renderAllNFTs(nfts, creators);
  } catch (error) {
    console.error("Failed to fetch data:", error.message);
  }
};
fetchData();
