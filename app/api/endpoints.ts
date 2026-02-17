export const ENDPOINTS = {

  API_STARSHIPS_LIST: (page: number = 1) => `/starships/?page=${page}`,
  API_STARSHIPS_DETAIL: (id: string) => `/starships/${id}/`,
  API_DUMMY: 'https://httpstat.us/400',

};
