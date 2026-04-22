import { useState, useEffect } from 'react'
import {
  Dumbbell, Timer, Activity, HeartPulse, Users, Camera,
  CheckCircle, CalendarX,
} from 'lucide-react'

type EventKey = 'deadlift' | 'burpee' | 'flexibility' | 'senior' | 'lunge' | 'photo'

interface EventDef {
  key: EventKey
  name: string
  icon: React.ElementType
  color: string
  divisions: string[]
}

const EVENTS: EventDef[] = [
  { key: 'deadlift',    name: '데드리프트 킹',  icon: Dumbbell,    color: '#2E7D32', divisions: ['남성부', '여성부', '시니어부'] },
  { key: 'burpee',      name: '버피 챌린지',    icon: Timer,       color: '#1565C0', divisions: ['초등부', '일반부', '시니어부'] },
  { key: 'flexibility', name: '유연성 대결',     icon: Activity,    color: '#6A1B9A', divisions: ['남성부', '여성부'] },
  { key: 'senior',      name: '시니어 체력왕',   icon: HeartPulse,  color: '#C0392B', divisions: ['60세 이상 단일부'] },
  { key: 'lunge',       name: '2인3각 런지',     icon: Users,       color: '#E65100', divisions: ['가족팀', '친구팀', '부부팀'] },
  { key: 'photo',       name: '머슬 포토존',     icon: Camera,      color: '#D4520A', divisions: ['일반 참가'] },
]

interface Registration {
  id: string
  event: EventKey
  division: string
  unit: string
  name: string
  phone: string
  registeredAt: string
}

const STORAGE_KEY = 'apt-festival-registrations-v1'

function load(): Registration[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function save(list: Registration[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

function maskName(name: string) {
  if (name.length <= 1) return name
  if (name.length === 2) return name[0] + '*'
  return name[0] + '*'.repeat(name.length - 2) + name[name.length - 1]
}

function maskPhone(phone: string) {
  return phone.replace(/(\d{3})-(\d{4})-(\d{4})/, '$1-****-$3')
}

function fmtPhone(val: string) {
  const n = val.replace(/\D/g, '').slice(0, 11)
  if (n.length <= 3) return n
  if (n.length <= 7) return `${n.slice(0, 3)}-${n.slice(3)}`
  return `${n.slice(0, 3)}-${n.slice(3, 7)}-${n.slice(7)}`
}

export default function RegistrationSection() {
  const [activeKey, setActiveKey] = useState<EventKey>('deadlift')
  const [division, setDivision] = useState(EVENTS[0].divisions[0])
  const [unit, setUnit] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => { setRegistrations(load()) }, [])

  const activeEv = EVENTS.find(e => e.key === activeKey)!

  function switchEvent(key: EventKey) {
    const ev = EVENTS.find(e => e.key === key)!
    setActiveKey(key)
    setDivision(ev.divisions[0])
    setSubmitted(false)
    setError('')
  }

  const counts = Object.fromEntries(
    EVENTS.map(e => [e.key, registrations.filter(r => r.event === e.key).length])
  ) as Record<EventKey, number>

  const recent = [...registrations]
    .sort((a, b) => new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime())
    .slice(0, 8)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!unit.trim()) return setError('동·호수를 입력해주세요.')
    if (!name.trim()) return setError('이름을 입력해주세요.')
    if (phone.replace(/\D/g, '').length < 10) return setError('연락처를 정확히 입력해주세요.')

    const reg: Registration = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      event: activeKey,
      division,
      unit: unit.trim(),
      name: name.trim(),
      phone,
      registeredAt: new Date().toISOString(),
    }
    const updated = [...registrations, reg]
    setRegistrations(updated)
    save(updated)
    setUnit('')
    setName('')
    setPhone('')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3500)
  }

  return (
    <section className="reg-section" id="registration">
      <div className="section-header">
        <div className="section-num">JOIN</div>
        <h2 className="section-title">
          <span className="section-title-inner">종목별 사전 신청</span>
        </h2>
        <p className="section-desc">
          참가 신청 후 현장 접수 없이 바로 입장!&nbsp;
          마감일 <strong style={{ color: 'var(--maple)' }}>2026년 10월 10일</strong>
        </p>
      </div>

      <div className="reg-layout">
        {/* ── 왼쪽: 신청 폼 ── */}
        <div className="reg-form-panel">
          {/* 탭 */}
          <div className="reg-tabs">
            {EVENTS.map(ev => {
              const Icon = ev.icon
              const isActive = ev.key === activeKey
              return (
                <button
                  key={ev.key}
                  className={`reg-tab${isActive ? ' active' : ''}`}
                  style={isActive ? {
                    background: ev.color + '18',
                    borderColor: ev.color,
                    color: ev.color,
                  } : undefined}
                  onClick={() => switchEvent(ev.key)}
                >
                  <Icon size={15} />
                  <span>{ev.name}</span>
                </button>
              )
            })}
          </div>

          {/* 폼 바디 */}
          <div className="reg-form-body">
            <div className="reg-event-badge" style={{ background: activeEv.color + '18', color: activeEv.color, borderColor: activeEv.color + '40' }}>
              <activeEv.icon size={17} />
              <span>{activeEv.name}</span>
            </div>

            {submitted ? (
              <div className="reg-success">
                <CheckCircle size={48} color="#2E7D32" />
                <h3>신청 완료!</h3>
                <p>사전 신청이 성공적으로 등록됐어요.<br />축제 당일 현장에서 만나요! 🍁</p>
              </div>
            ) : (
              <form className="reg-form" onSubmit={handleSubmit}>
                {/* 부문 선택 */}
                <div className="reg-field">
                  <label>부문 선택</label>
                  <div className="reg-div-group">
                    {activeEv.divisions.map(d => (
                      <button
                        key={d}
                        type="button"
                        className={`reg-div-btn${division === d ? ' active' : ''}`}
                        style={division === d ? {
                          background: activeEv.color,
                          borderColor: activeEv.color,
                          color: '#fff',
                        } : undefined}
                        onClick={() => setDivision(d)}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="reg-field">
                  <label htmlFor="reg-unit">동·호수</label>
                  <input
                    id="reg-unit"
                    className="reg-input"
                    type="text"
                    placeholder="예) 202동 1001호"
                    value={unit}
                    onChange={e => setUnit(e.target.value)}
                  />
                </div>

                <div className="reg-field">
                  <label htmlFor="reg-name">이름</label>
                  <input
                    id="reg-name"
                    className="reg-input"
                    type="text"
                    placeholder="이름을 입력하세요"
                    value={name}
                    onChange={e => setName(e.target.value)}
                  />
                </div>

                <div className="reg-field">
                  <label htmlFor="reg-phone">연락처</label>
                  <input
                    id="reg-phone"
                    className="reg-input"
                    type="tel"
                    placeholder="010-0000-0000"
                    value={phone}
                    onChange={e => setPhone(fmtPhone(e.target.value))}
                  />
                </div>

                {error && <p className="reg-error">{error}</p>}

                <button
                  type="submit"
                  className="reg-submit"
                  style={{ background: activeEv.color }}
                >
                  신청하기
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ── 오른쪽: 통계 패널 ── */}
        <div className="reg-stats-panel">
          {/* 마감일 */}
          <div className="reg-deadline">
            <CalendarX size={22} color="var(--rust)" />
            <div>
              <div className="reg-deadline-label">사전 신청 마감</div>
              <div className="reg-deadline-date">2026년 10월 10일</div>
            </div>
          </div>

          {/* 총 신청 */}
          <div className="reg-total-box">
            <span className="reg-total-num">{registrations.length}</span>
            <span className="reg-total-unit">명 신청 완료</span>
          </div>

          {/* 종목별 카운트 */}
          <div className="reg-counts">
            <div className="reg-counts-title">종목별 신청 현황</div>
            {EVENTS.map(ev => {
              const Icon = ev.icon
              return (
                <div key={ev.key} className="reg-count-row">
                  <div className="reg-count-left">
                    <Icon size={13} color={ev.color} />
                    <span>{ev.name}</span>
                  </div>
                  <span className="reg-count-badge" style={{ background: ev.color }}>
                    {counts[ev.key]}명
                  </span>
                </div>
              )
            })}
          </div>

          {/* 최근 신청자 */}
          <div className="reg-recent">
            <div className="reg-recent-title">최근 신청자</div>
            {recent.length === 0 ? (
              <p className="reg-recent-empty">아직 신청자가 없습니다.<br />첫 번째로 신청해보세요! 🏆</p>
            ) : (
              <ul className="reg-recent-list">
                {recent.map(r => {
                  const ev = EVENTS.find(e => e.key === r.event)!
                  return (
                    <li key={r.id} className="reg-recent-item">
                      <div className="reg-recent-meta">
                        <span className="reg-recent-name">{maskName(r.name)}</span>
                        <span className="reg-recent-phone">{maskPhone(r.phone)}</span>
                      </div>
                      <span className="reg-recent-badge" style={{ background: ev.color }}>
                        {ev.name}
                      </span>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
