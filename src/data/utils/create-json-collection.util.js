/* ------------------------------------------------------------------
   Creates an in-memory collection service backed by a JSON data file.

   The JSON file (served from /public/data) is fetched once and cached.
   create / update / remove mutate the cached copy for the current
   browser session — a browser cannot write back to a disk file, so
   changes are not persisted across reloads.

   This is the data layer's *current* implementation. To move to a real
   backend later, replace this factory with an API-backed one that has
   the same method signatures (getAll, getById, query, create, update,
   remove); the entity services and the rest of the app stay unchanged.
------------------------------------------------------------------ */
export function createJsonCollection(url) {
  let cache = null
  let loadPromise = null

  function load() {
    if (cache) return Promise.resolve(cache)
    if (!loadPromise) {
      loadPromise = fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error(`Failed to load data file: ${url}`)
          return res.json()
        })
        .then((data) => {
          cache = data
          return cache
        })
    }
    return loadPromise
  }

  const nextId = (list) => list.reduce((max, item) => Math.max(max, item.id), 0) + 1

  return {
    /* Returns a shallow copy of the collection. */
    async getAll() {
      return [...(await load())]
    },

    /* Returns a single record by id, or undefined. */
    async getById(id) {
      return (await load()).find((item) => item.id === Number(id))
    },

    /* Returns every record matching the predicate. */
    async query(predicate) {
      return (await load()).filter(predicate)
    },

    /* Inserts a new record (id assigned automatically) and returns it. */
    async create(data) {
      const list = await load()
      const record = { ...data, id: nextId(list) }
      list.unshift(record)
      return { ...record }
    },

    /* Applies changes to an existing record and returns the updated record. */
    async update(id, changes) {
      const list = await load()
      const index = list.findIndex((item) => item.id === Number(id))
      if (index === -1) return undefined
      list[index] = { ...list[index], ...changes, id: list[index].id }
      return { ...list[index] }
    },

    /* Removes a record by id. */
    async remove(id) {
      const list = await load()
      const index = list.findIndex((item) => item.id === Number(id))
      if (index !== -1) list.splice(index, 1)
    },
  }
}
