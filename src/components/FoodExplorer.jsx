import { useMemo, useState } from 'react'
import { ArrowUpRight, Camera, Flame, MapPin, Rotate3D, Sparkles, UtensilsCrossed } from 'lucide-react'
import { Reveal, SectionTitle, Tag } from './ui.jsx'
import { CUISINE_COMPARISON, DISHES, DISH_BY_ID, FOOD_CATEGORIES } from '../data/food.js'

const TABS = [
  { id: 'taste', label: 'Taste' },
  { id: 'method', label: 'Method' },
  { id: 'culture', label: 'Culture' },
  { id: 'where', label: 'Where to eat' },
]

export default function FoodExplorer() {
  const [category, setCategory] = useState('all')
  const [activeId, setActiveId] = useState('stinky-tofu')
  const [tab, setTab] = useState('taste')
  const [spin, setSpin] = useState(false)
  const active = DISH_BY_ID[activeId]
  const dishes = useMemo(
    () => (category === 'all' ? DISHES : DISHES.filter((dish) => dish.category === category)),
    [category],
  )

  const selectDish = (id) => {
    setActiveId(id)
    setTab('taste')
    setSpin(false)
  }

  return (
    <section className="section food-section" id="food">
      <div className="section-inner">
        <SectionTitle
          index="05"
          eyebrow="THE TASTE OF CHANGSHA"
          title="Heat, smoke and late nights"
          chinese="长沙味道"
          description="Hunan cuisine is one of China’s eight great regional traditions: direct chilli heat, fermented savour, pickles and smoke. These ten dishes explain how Changsha actually eats."
        />

        <Reveal className="food-showcase">
          <div className="food-stage">
            <div className={`food-3d ${spin ? 'is-spinning' : ''}`}>
              <div className="food-3d-inner">
                <img src={active.image.src} alt={active.image.note || active.name} />
                <span className="food-3d-label"><Flame size={13} /> {active.chinese}</span>
              </div>
              <div className="ingredient-orbit" aria-hidden="true">
                {active.ingredients.slice(0, 5).map((ingredient, index) => (
                  <span key={ingredient} style={{ '--i': index }}>{ingredient}</span>
                ))}
              </div>
            </div>
            <button type="button" className="food-spin" onClick={() => setSpin((value) => !value)}>
              <Rotate3D size={15} /> {spin ? 'Stop rotation' : 'Rotate the plate'}
            </button>
            <a className="food-credit" href={active.image.page} target="_blank" rel="noreferrer">
              <Camera size={11} /> {active.image.credit} <ArrowUpRight size={10} />
            </a>
          </div>

          <div className="food-profile">
            <div className="food-profile-head">
              <div>
                <span className="mini-kicker">DISH {String(DISHES.findIndex((dish) => dish.id === active.id) + 1).padStart(2, '0')} / {String(DISHES.length).padStart(2, '0')}</span>
                <h3>{active.name}</h3>
                <div className="food-profile-names">
                  <span>{active.chinese}</span>
                  <span>{active.pinyin}</span>
                </div>
              </div>
              <Tag tone="amber">{active.category.toUpperCase()}</Tag>
            </div>

            <p className="food-tagline">“{active.tagline}”</p>
            {active.imageNote && <p className="food-image-note"><Camera size={12} /> {active.imageNote} <a href={active.image.page} target="_blank" rel="noreferrer">{active.image.credit}</a></p>}

            <div className="food-tabs" role="tablist" aria-label="Dish details">
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === item.id}
                  className={tab === item.id ? 'is-active' : ''}
                  onClick={() => setTab(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="food-tab-body">
              {tab === 'taste' && (
                <div>
                  <p>{active.taste}</p>
                  <div className="ingredient-chips">
                    {active.ingredients.map((ingredient) => <span key={ingredient}>{ingredient}</span>)}
                  </div>
                </div>
              )}
              {tab === 'method' && (
                <ol className="food-method">
                  {active.method.map((step) => <li key={step}>{step}</li>)}
                </ol>
              )}
              {tab === 'culture' && (
                <div>
                  <p>{active.culture}</p>
                  <p className="food-when"><UtensilsCrossed size={14} /> {active.when}</p>
                </div>
              )}
              {tab === 'where' && (
                <div>
                  <p className="food-when"><MapPin size={14} /> Look for it at:</p>
                  <div className="food-locations">
                    {active.locations.map((location) => <span key={location}>{location}</span>)}
                  </div>
                  <p className="food-when"><Sparkles size={14} /> Pairs with: {active.related.map((id) => DISH_BY_ID[id]?.name).filter(Boolean).join(', ')}</p>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        <div className="food-filters" role="tablist" aria-label="Food categories">
          {FOOD_CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={category === item.id ? 'is-active' : ''}
              onClick={() => setCategory(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="food-grid">
          {dishes.map((dish) => (
            <button
              key={dish.id}
              type="button"
              className={`food-card ${dish.id === active.id ? 'is-active' : ''}`}
              onClick={() => selectDish(dish.id)}
            >
              <div className="food-card-media">
                <img src={dish.image.src} alt={dish.image.note || dish.name} loading="lazy" />
                <span>{dish.chinese}</span>
              </div>
              <div className="food-card-body">
                <strong>{dish.name}</strong>
                <small>{dish.pinyin}</small>
                <p>{dish.tagline}</p>
              </div>
            </button>
          ))}
        </div>

        <Reveal className="cuisine-compare glass-panel">
          <div className="cuisine-compare-head">
            <div>
              <span className="mini-kicker">CUISINE COMPARISON</span>
              <h3>Hunan is not Sichuan</h3>
            </div>
            <p>Both are famous for heat, but the source and style of that heat are different. This comparison is a tasting guide, not a ranking.</p>
          </div>
          <div className="cuisine-table">
            <div className="cuisine-row is-head">
              <span>Cuisine</span><span>Heat</span><span>Signature</span><span>Character</span>
            </div>
            {CUISINE_COMPARISON.map((row) => (
              <div className="cuisine-row" key={row.cuisine}>
                <strong>{row.cuisine}</strong>
                <span>{row.heat}</span>
                <span>{row.signature}</span>
                <span>{row.character}</span>
              </div>
            ))}
          </div>
          <p className="food-source-note">
            Dish photography is representative and individually credited. Changsha preparations vary by cook and season;
            the descriptions here explain the common form, not a single official recipe.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
