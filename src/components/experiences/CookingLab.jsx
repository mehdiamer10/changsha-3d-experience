import { useState } from 'react'
import { ChefHat, Flame, Info, Play, RotateCcw, Utensils } from 'lucide-react'
import { DISHES } from '../../data/food.js'
import { COOK_IDS, COOK_STORIES } from '../../data/experiences.js'
import { getSources } from '../../data/sources.js'

const dishes = COOK_IDS.map((id) => DISHES.find((dish) => dish.id === id)).filter(Boolean)

export default function CookingLab() {
  const [selected, setSelected] = useState(0)
  const [stage, setStage] = useState(0)
  const [running, setRunning] = useState(false)
  const dish = dishes[selected]
  const story = COOK_STORIES[dish.id]
  const sources = getSources(dish.sources || [])

  const select = (index) => { setSelected(index); setStage(0); setRunning(false) }
  const advance = () => {
    setRunning(true)
    setStage((current) => (current + 1) % dish.method.length)
  }

  return (
    <div className="exp-cook">
      <div className="exp-cook-head">
        <div>
          <span className="mini-kicker"><ChefHat size={13} /> THE HUNAN COOKING EXPERIENCE</span>
          <h3>Four dishes, four methods, one food culture</h3>
          <p>Step through the preparation stages, inspect the ingredients, and read why each dish matters in Changsha.</p>
        </div>
        <div className="exp-cook-tabs" role="tablist" aria-label="Dishes">
          {dishes.map((item, index) => (
            <button key={item.id} type="button" role="tab" aria-selected={index === selected} className={index === selected ? 'is-active' : ''} onClick={() => select(index)}>
              <span>{item.chinese}</span>
              <strong>{item.name}</strong>
            </button>
          ))}
        </div>
      </div>

      <div className="exp-cook-layout">
        <div className="exp-cook-visual">
          <img src={dish.image.src} alt={dish.imageNote || dish.name} />
          <div className="exp-cook-visual-shade" />
          <div className="exp-cook-visual-title">
            <span>{dish.chinese} · {dish.pinyin}</span>
            <strong>{dish.name}</strong>
            <p>{dish.tagline}</p>
          </div>
          <div className="exp-cook-credit"><a href={dish.image.page} target="_blank" rel="noreferrer">{dish.image.credit} · see source</a></div>
        </div>

        <div className="exp-cook-steps">
          <div className="exp-cook-step-head">
            <span className="mini-kicker"><Flame size={13} /> PREPARATION · {story.stageTitle}</span>
            <div className="exp-cook-progress">
              {dish.method.map((step, index) => (
                <button key={step} type="button" className={index === stage ? 'is-active' : index < stage ? 'is-done' : ''} onClick={() => { setStage(index); setRunning(true) }} aria-label={`Show stage ${index + 1}`} />
              ))}
            </div>
          </div>
          <div className="exp-cook-stage" key={`${dish.id}-${stage}`}>
            <div className={`exp-cook-anim ${running ? 'is-running' : ''}`}>
              <Utensils size={30} />
              <span className="exp-cook-ring" />
              <span className="exp-cook-ring second" />
            </div>
            <div>
              <span className="exp-cook-step-no">STEP {String(stage + 1).padStart(2, '0')} / {String(dish.method.length).padStart(2, '0')}</span>
              <p>{dish.method[stage]}</p>
            </div>
          </div>
          <div className="exp-cook-controls">
            <button type="button" className="primary-button small" onClick={advance}><Play size={14} /> Next stage</button>
            <button type="button" className="secondary-button small" onClick={() => { setStage(0); setRunning(false) }}><RotateCcw size={14} /> Reset</button>
          </div>
          <div className="exp-cook-ingredients">
            <span className="mini-kicker">MAIN INGREDIENTS</span>
            <div>{dish.ingredients.map((item) => <span key={item}>{item}</span>)}</div>
          </div>
          <div className="exp-cook-story">
            <strong>Why it matters</strong>
            <p>{story.story}</p>
            <p className="exp-cook-when">{dish.when}</p>
          </div>
          <div className="exp-cook-sources">
            {sources.map((source) => <a key={source.id} href={source.url} target="_blank" rel="noreferrer">{source.label}</a>)}
          </div>
        </div>
      </div>

      <div className="exp-honesty">
        <Info size={15} />
        <p><strong>Format:</strong> the preparation sequence is an original animated diagram built from the verified recipe steps in the food database, not licensed video footage. The photograph is representative and credited beside the image.</p>
      </div>
    </div>
  )
}
