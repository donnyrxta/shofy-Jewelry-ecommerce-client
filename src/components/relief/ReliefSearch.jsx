import Mark from "./Mark";

export default function ReliefSearch({ id, query = "", collection = "", sort = "featured", action = "/search" }) {
  return <form className="edition-search" role="search" action={action} method="get">
    <label htmlFor={id} className="visually-hidden">Search by area or bulletin</label>
    {collection && <input type="hidden" name="collection" value={collection} />}
    {sort !== "featured" && <input type="hidden" name="sort" value={sort} />}
    <input key={query} id={id} name="q" type="search" defaultValue={query} maxLength={80} placeholder="Search area or bulletin" />
    <button type="submit" aria-label="Search maps"><Mark name="search" size={20} /></button>
  </form>;
}
