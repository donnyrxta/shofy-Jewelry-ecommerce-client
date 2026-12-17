const paths = {
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
  basket: "M4 8h16l1 13H3L4 8Zm4 2V6a4 4 0 1 1 8 0v4",
  menu: "M2 7h20M2 16h20",
  close: "m5 5 14 14M5 19 19 5",
  layers: "m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5",
  size: "M2 5h20v14H2zM6 5v4m4-4v2m4-2v4m4-4v2",
  order: "M3 6.5 12 2l9 4.5V17l-9 5-9-5zM3 6.5l9 5 9-5M12 11.5V22M7.5 4.25l9 4.8",
  book: "M12 6c-3-2-6-2-10-2v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2Zm0 0v15",
  zoom: "M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",
  location: "M19 9c0 5-7 13-7 13S5 14 5 9a7 7 0 1 1 14 0Zm-4.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
  check: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM7 12l3.5 3.5L17 9",
  message: "M21 11a9 9 0 0 1-13 8l-6 2 2-6A9 9 0 1 1 21 11ZM8 9h8m-8 4h5",
};

export default function Mark({ name, size = 22 }) {
  return <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" viewBox="0 0 24 24">
    <path d={paths[name]} />
  </svg>;
}
