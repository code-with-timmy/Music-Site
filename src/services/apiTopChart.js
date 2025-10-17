const JAMENDO_CLIENT_ID = "7a72b77c	";

export async function getCountryList() {
  const res = await fetch(
    `https://api.jamendo.com/v3.0/tracks/?client_id=${JAMENDO_CLIENT_ID}&format=json&limit=10&order=popularity_total`
  );

  const data = await res.json();
  return data.results;
}
export async function getTopTracks() {
  const res = await fetch(
    `https://api.jamendo.com/v3.0/tracks/?client_id=${JAMENDO_CLIENT_ID}&format=json&limit=3&order=popularity_total`
  );

  const data = await res.json();
  return data.results;
}
export async function getNewRelease() {
  const res = await fetch(
    `https://api.jamendo.com/v3.0/tracks/?client_id=${JAMENDO_CLIENT_ID}&format=json&limit=10&audioformat=mp31&order=popularity_total&include=musicinfo`
  );

  const data = await res.json();
  return data.results;
}
