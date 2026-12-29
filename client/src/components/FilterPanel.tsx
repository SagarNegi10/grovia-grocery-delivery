
const FilterPanel = ({categories, category, minPrice, maxPrice, updateFilters, clearFilters, hasFilters} : any) => {

    const caregoriesWithAll = [{slug: "", name: "All Categories"}, ...categories]

  return (
    <div className="space-y-6">
        {/* Categories */}
        <div>
            <h3 className="text-sm font-semibold text-app-green mb-3">Categories</h3>
            <div className="space-y-1.5">
                {caregoriesWithAll.map((cat: any) => (
                    <button onClick={() => updateFilters("category", cat.slug)} key={cat.slug} className={`block w-full text-left px-3 py-2 text-sm rounded-md transition-all ${category === cat.slug ? "bg-app-green text-white" : "text-app-text-light hover:bg-app-cream"}`}>
                        {cat.name}
                    </button>
                ))}
            </div>
        </div>
        {/* Price range */}
        <div>
            <h3 className="text-sm font-semibold text-app-green mb-3">Categories</h3>
            <div className="flex items-center gap-2">
                <input className="w-full px-3 py-2 text-sm bg-white rounded-lg border not-focus:border-app-border" type="number" placeholder="Min" value={minPrice} onChange={(e) => updateFilters('minPrice', e.target.value)}/>

                <span className="text-app-text-light">-</span>

                <input className="w-full px-3 py-2 text-sm bg-white rounded-lg border not-focus:border-app-border" type="number" placeholder="Max" value={maxPrice} onChange={(e) => updateFilters('maxPrice', e.target.value)}/>
            </div>
        </div>

        {hasFilters && (
            <button onClick={clearFilters} className="w-full py-2 text-sm text-app-error hover:bg-red-50 rounded-lg transition-colors font-medium">Clear All Filters</button>
        )}
    </div>
  )
}

export default FilterPanel
