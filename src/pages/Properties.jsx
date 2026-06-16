import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import PageTransition from '../components/common/PageTransition'
import PageHeader from '../components/ui/PageHeader'
import PropertyCard from '../components/ui/PropertyCard'
import { properties } from '../data/properties'

const tabs = [
  { key: 'all', label: 'All' },
  { key: 'buy', label: 'Buy' },
  { key: 'rent', label: 'Rent' },
  { key: 'commercial', label: 'Commercial' },
  { key: 'luxury', label: 'Luxury' },
]

const types = ['All Types', 'Villa', 'Apartment', 'Commercial', 'Land']
const budgets = [
  { label: 'Any Budget', min: 0, max: Infinity },
  { label: 'Under $5M', min: 0, max: 5000000 },
  { label: '$5M – $10M', min: 5000000, max: 10000000 },
  { label: '$10M+', min: 10000000, max: Infinity },
]

const PER_PAGE = 6

export default function Properties() {
  const [params] = useSearchParams()
  const [tab, setTab] = useState('all')
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All Types')
  const [budget, setBudget] = useState(0)
  const [page, setPage] = useState(1)

  // Honour ?type= from category links.
  useEffect(() => {
    const t = params.get('type')
    if (t && types.includes(t)) setType(t)
  }, [params])

  const filtered = useMemo(() => {
    const b = budgets[budget]
    return properties.filter((p) => {
      const matchTab =
        tab === 'all' ||
        p.category === tab ||
        (tab === 'rent' && p.status === 'For Rent') ||
        (tab === 'buy' && p.status === 'For Sale' && p.category !== 'commercial')
      const matchType = type === 'All Types' || p.type === type
      const matchQuery =
        !query ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.location.toLowerCase().includes(query.toLowerCase())
      const matchBudget = p.price >= b.min && p.price <= b.max
      return matchTab && matchType && matchQuery && matchBudget
    })
  }, [tab, type, query, budget])

  // Reset to first page whenever filters change.
  useEffect(() => setPage(1), [tab, type, query, budget])

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const reset = () => {
    setTab('all')
    setQuery('')
    setType('All Types')
    setBudget(0)
  }

  return (
    <PageTransition>
      <PageHeader
        eyebrow="The Collection"
        title="Browse our"
        highlight="portfolio"
        description="Filter the full Aurelia catalogue by intent, type, and budget to find a residence that fits your vision."
        crumbs={[{ label: 'Properties' }]}
      />

      <div className="container-px mx-auto max-w-7xl pb-24">
        {/* Filter bar */}
        <div className="rounded-4xl glass-strong p-4 shadow-soft sm:p-5">
          {/* Tabs */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  tab === t.key ? 'text-ink-950' : 'text-white/65 hover:text-white'
                }`}
              >
                {tab === t.key && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-full bg-gold-gradient"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>

          {/* Inputs */}
          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_auto]">
            <label className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-gold-300" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or location"
                className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold-300/50 focus:outline-none [&>option]:bg-ink-800"
            >
              {types.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <select
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold-300/50 focus:outline-none [&>option]:bg-ink-800"
            >
              {budgets.map((b, i) => (
                <option key={b.label} value={i}>
                  {b.label}
                </option>
              ))}
            </select>
            <button
              onClick={reset}
              className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 px-4 py-3 text-sm text-white/65 transition-colors hover:border-gold-300/40 hover:text-gold-200"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>

        {/* Result count */}
        <div className="mt-8 flex items-center justify-between">
          <p className="text-sm text-white/50">
            Showing <span className="text-white">{visible.length}</span> of{' '}
            <span className="text-white">{filtered.length}</span> residences
          </p>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <motion.div layout className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-16 flex flex-col items-center gap-4 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full glass text-gold-200">
              <X className="h-7 w-7" />
            </span>
            <p className="text-lg font-medium text-white">No residences match your filters</p>
            <button onClick={reset} className="text-sm text-gold-200 hover:text-gold-100">
              Clear all filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div className="mt-14 flex items-center justify-center gap-2">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`grid h-11 w-11 place-items-center rounded-full text-sm font-medium transition-all ${
                  page === i + 1
                    ? 'bg-gold-gradient text-ink-950'
                    : 'glass text-white/65 hover:text-white'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  )
}
