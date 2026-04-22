import { useEffect } from 'react'
import {
  Calendar, Clock, MapPin, Users, Baby, Backpack, Dumbbell,
  HeartHandshake, Mic, Leaf, Star, ShoppingBag, Utensils, Map,
  Trophy, Timer, Activity, HeartPulse, Camera, PartyPopper,
  Moon, Gift, Banknote, Target, Lightbulb, Scissors,
  ShieldCheck, Megaphone, Tent, GitBranch, Crown, Shield,
  FerrisWheel, Sparkles
} from 'lucide-react'
import './App.css'
import RegistrationSection from './RegistrationSection'

const LEAVES = ['🍂', '🍁', '🍃', '🌰', '🎃']

function App() {
  useEffect(() => {
    const hero = document.querySelector('.hero') as HTMLElement
    if (!hero) return
    for (let i = 0; i < 22; i++) {
      const l = document.createElement('div')
      l.className = 'leaf'
      l.textContent = LEAVES[Math.floor(Math.random() * LEAVES.length)]
      l.style.left = Math.random() * 100 + 'vw'
      l.style.animationDuration = (6 + Math.random() * 9) + 's'
      l.style.animationDelay = (Math.random() * 12) + 's'
      l.style.fontSize = (14 + Math.random() * 16) + 'px'
      hero.appendChild(l)
    }
  }, [])

  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-logo">🍁 포레스쿼어 가을 대축제</div>
          <ul className="nav-links">
            <li><a href="#target">참여 대상</a></li>
            <li><a href="#zone">구역별 행사</a></li>
            <li><a href="#fitness">헬스 챔피언십</a></li>
            <li><a href="#registration">사전 신청</a></li>
            <li><a href="#timetable">타임테이블</a></li>
            <li><a href="#budget">예산</a></li>
            <li><a href="#team">운영진</a></li>
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <div className="hero">
        <div className="badge">2026 포레스쿼어 가을 대축제 공식 기획안 v3</div>
        <h1 className="hero-title">우리 동네<br />가을 대폭발</h1>
        <p className="hero-sub">단풍보다 더 뜨겁게 — 포레스쿼어 전 단지가 축제장으로</p>
        <div className="hero-date">
          <div className="date-chip"><Calendar size={15} /> 2026년 10월 17일(토) ~ 18일(일)</div>
          <div className="date-chip"><Clock size={15} /> 오전 10시 ~ 오후 8시</div>
          <div className="date-chip"><MapPin size={15} /> 전 단지 공용 공간</div>
        </div>
        <div className="concept-box">
          <Sparkles size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6, color: 'var(--maple)' }} />
          <strong>축제 컨셉:</strong> 선선한 가을 바람 속, 아파트 단지 전체가 하나의 축제 마을로!<br />
          헬스장 최강자 가리기부터 단풍 마켓, 고구마 구이 야시장까지 —{' '}
          <strong>201동~206동 전부 연결된 가을 대폭발</strong>
        </div>
      </div>

      <hr className="divider" />

      {/* 참여 대상 */}
      <section id="target">
        <div className="section-header">
          <div className="section-num">WHO</div>
          <h2 className="section-title">
            <span className="section-title-inner">남녀노소 전원 참여</span>
            <Users size={36} color="var(--maple)" />
          </h2>
          <p className="section-desc">영유아부터 어르신까지, 혼자 와도 가족이랑 와도 빠짐없이 즐기는 구조!</p>
        </div>
        <div className="target-grid">
          <div className="target-card">
            <div className="target-icon"><Baby size={50} color="#FF8C42" /></div>
            <div className="target-title">영유아</div>
            <div className="target-desc">유아놀이터 + 보육시설 활용 안전 가을 놀이 프로그램</div>
          </div>
          <div className="target-card">
            <div className="target-icon"><Backpack size={50} color="var(--maple)" /></div>
            <div className="target-title">초등학생</div>
            <div className="target-desc">어린이놀이터 미션 투어 + 가을 스탬프 랠리 + 밤줍기 체험</div>
          </div>
          <div className="target-card">
            <div className="target-icon"><Dumbbell size={50} color="var(--forest)" /></div>
            <div className="target-title">청년·성인</div>
            <div className="target-desc">헬스장 챔피언십, 스포츠 챌린지, 야시장 & 플리마켓</div>
          </div>
          <div className="target-card">
            <div className="target-icon"><HeartHandshake size={50} color="#5D4037" /></div>
            <div className="target-title">어르신</div>
            <div className="target-desc">정감의 뜰 힐링 프로그램 + 가을 노래자랑 + 체력왕 이벤트</div>
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* 구역별 행사 */}
      <section id="zone">
        <div className="section-header">
          <div className="section-num">ZONE</div>
          <h2 className="section-title">
            <span className="section-title-inner">6개 구역 가을 완전 정복</span>
            <Map size={36} color="var(--maple)" />
          </h2>
          <p className="section-desc">배치도 속 모든 공간을 역할에 맞게 배정 — 어디에 있든 축제 한가운데!</p>
        </div>
        <div className="zone-grid">
          <div className="zone-card c1">
            <span className="zone-emoji"><Mic size={38} color="var(--maple)" /></span>
            <span className="zone-location"><MapPin size={11} /> 중앙광장 (포레스쿼어)</span>
            <div className="zone-name">MAIN STAGE<br />가을 대폭발 무대</div>
            <div className="zone-desc">단지 정중앙! 전체 행사의 심장. 공연·세리머니·이벤트가 다 여기서 터진다.</div>
            <ul className="activity-list">
              <li>개막식 & 단풍 퍼포먼스 세리머니</li>
              <li>주민 노래자랑 & 버스킹 무대</li>
              <li>단지 마스코트 선발대회</li>
              <li>DJ 가을 파티 (토요일 저녁 7시~)</li>
              <li>경품 대추첨 — 1등 에어프라이어!</li>
            </ul>
          </div>
          <div className="zone-card c2">
            <span className="zone-emoji"><Dumbbell size={38} color="var(--forest)" /></span>
            <span className="zone-location"><MapPin size={11} /> 202동 1층 헬스장 (어린이놀이터 앞)</span>
            <div className="zone-name">MUSCLE WAR<br />가을 헬스 챔피언십</div>
            <div className="zone-desc">202동 1층에 위치! 어린이놀이터 바로 앞이라 가족 단위 참가가 더 쉬워. 단지 최초 피트니스 토너먼트 개최.</div>
            <ul className="activity-list">
              <li>데드리프트 킹 대회 (남/여/시니어)</li>
              <li>1분 버피 챌린지 전 연령 참가</li>
              <li>유연성 대결 — 누가 더 찢나</li>
              <li>시니어 기초체력 측정 이벤트</li>
              <li>2인 3각 런지 (가족팀 환영)</li>
              <li>비포-애프터 가을 포토존</li>
            </ul>
          </div>
          <div className="zone-card c3">
            <span className="zone-emoji"><Leaf size={38} color="#E67E22" /></span>
            <span className="zone-location"><MapPin size={11} /> 정감의 뜰 (주민휴게시설)</span>
            <div className="zone-name">HEALING GARDEN<br />어르신 가을 힐링 존</div>
            <div className="zone-desc">선선한 가을 날씨에 딱 맞는 야외 힐링 공간. 어르신들만의 특별 프로그램.</div>
            <ul className="activity-list">
              <li>가을 화분 만들기 워크숍</li>
              <li>전통 가을 다도 체험</li>
              <li>7080 가을 노래방 부스</li>
              <li>어르신 캘리그라피 & 단풍 엽서 전시</li>
            </ul>
          </div>
          <div className="zone-card c4">
            <span className="zone-emoji"><Star size={38} color="#8E44AD" /></span>
            <span className="zone-location"><MapPin size={11} /> 어린이놀이터 ×2 + 유아놀이터</span>
            <div className="zone-name">KID'S AUTUMN<br />어린이 가을 왕국</div>
            <div className="zone-desc">3개 놀이 공간을 스탬프 투어로 연결! 가을 테마로 꽉 채웠어.</div>
            <ul className="activity-list">
              <li>단지 보물찾기 스탬프 투어</li>
              <li>가을 낙엽 아트 체험</li>
              <li>고구마 캐기 체험 이벤트</li>
              <li>아기 크롤링 레이스 (유아놀이터)</li>
              <li>거대 에어 바운스 설치</li>
            </ul>
          </div>
          <div className="zone-card c5">
            <span className="zone-emoji"><ShoppingBag size={38} color="#2980B9" /></span>
            <span className="zone-location"><MapPin size={11} /> 김성초화원 (204동 옆)</span>
            <div className="zone-name">AUTUMN MARKET<br />가을 꽃 & 플리마켓</div>
            <div className="zone-desc">가을 화원 배경으로 플리마켓 + 공방 체험 + 포토존 운영!</div>
            <ul className="activity-list">
              <li>주민 플리마켓 (입점 신청제)</li>
              <li>가을 드라이플라워 리스 만들기</li>
              <li>단풍 포토부스 — 무료 촬영 증정</li>
              <li>지역 작가 가을 아트 마켓</li>
            </ul>
          </div>
          <div className="zone-card c6">
            <span className="zone-emoji"><Utensils size={38} color="#E67E22" /></span>
            <span className="zone-location"><MapPin size={11} /> 진입광장 + 보행자출입구</span>
            <div className="zone-name">FOOD REPUBLIC<br />가을 먹거리 공화국</div>
            <div className="zone-desc">입구 라인이 가을 야시장으로 변신! 들어서는 순간 코가 먼저 축제 입장.</div>
            <ul className="activity-list">
              <li>로컬 맛집 푸드트럭 6대</li>
              <li>고구마·밤 구이 야외 화덕 부스</li>
              <li>주민 쿠킹 배틀 (최고의 집밥 대결)</li>
              <li>어린이 도시락 꾸미기 대회</li>
              <li>야시장 감성 저녁 야간 운영</li>
            </ul>
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* 헬스장 스페셜 */}
      <div className="gym-section" id="fitness">
        <div className="gym-inner">
          <div className="gym-badge"><Star size={13} /> SPECIAL HIGHLIGHT — 가을 특별판</div>
          <h2 className="gym-title">202동 1층 헬스장에서<br /><em>가을 최강자</em>를 가린다</h2>
          <p className="gym-desc">
            202동 1층 헬스장 (어린이놀이터 앞) 운영!<br />
            단지 최초 <strong style={{ color: 'var(--amber)' }}>AUTUMN FITNESS CHAMPIONSHIP</strong> — 예선부터 결선까지 이틀에 걸쳐 진행.
          </p>
          <div className="gym-events">
            <div className="gym-event">
              <div className="gym-event-icon"><Dumbbell size={34} /></div>
              <div className="gym-event-name">데드리프트 킹</div>
              <div className="gym-event-desc">체중 대비 최다 중량 도전. 남/여/시니어 3개 부문. 예선 → 결선 토너먼트.</div>
            </div>
            <div className="gym-event">
              <div className="gym-event-icon"><Timer size={34} /></div>
              <div className="gym-event-name">1분 버피 챌린지</div>
              <div className="gym-event-desc">나이 불문 참가! 초등학생부터 어르신까지 모두 도전하는 평등한 이벤트.</div>
            </div>
            <div className="gym-event">
              <div className="gym-event-icon"><Activity size={34} /></div>
              <div className="gym-event-name">유연성 대결</div>
              <div className="gym-event-desc">측정 도구로 공정하게. 의외의 60대 우승자 속출 예상. 기대 이상의 반전!</div>
            </div>
            <div className="gym-event">
              <div className="gym-event-icon"><HeartPulse size={34} /></div>
              <div className="gym-event-name">시니어 체력왕</div>
              <div className="gym-event-desc">60세+ 어르신 대상. 악력·균형감·유산소 3종 측정 후 건강나이 알려드림.</div>
            </div>
            <div className="gym-event">
              <div className="gym-event-icon"><Users size={34} /></div>
              <div className="gym-event-name">2인3각 런지</div>
              <div className="gym-event-desc">2명이 짝지어 런지 거리 겨루기. 부모-자녀, 부부, 친구 팀 모두 환영!</div>
            </div>
            <div className="gym-event">
              <div className="gym-event-icon"><Camera size={34} /></div>
              <div className="gym-event-name">가을 머슬 포토존</div>
              <div className="gym-event-desc">단풍 배경 + AI 필터로 근육 자랑. SNS 업로드 시 경품 응모 자동 참여!</div>
            </div>
          </div>
          <div className="gym-prize">
            <div className="gym-prize-icon"><Trophy size={52} /></div>
            <div className="gym-prize-text">
              <h3>총상금 + 단지 헬스장 1년 이용권 증정!</h3>
              <p>1위: 상품권 10만원 + 헬스장 1년권 / 2위: 5만원 + 6개월 / 3위: 상품권 3만원<br />
              참가자 전원 단백질 바 & 가을 에디션 운동 타월 굿즈 증정</p>
            </div>
          </div>
        </div>
      </div>

      <hr className="divider" />

      {/* 사전 신청 시스템 */}
      <RegistrationSection />

      <hr className="divider" />

      {/* 타임테이블 */}
      <section id="timetable">
        <div className="section-header">
          <div className="section-num">TIME</div>
          <h2 className="section-title">
            <span className="section-title-inner">Day 1 타임테이블</span>
            <span style={{ fontSize: 36 }}>⏰</span>
          </h2>
          <p className="section-desc">2026년 10월 17일 토요일 흐름. 일요일은 가족 중심 + 폐막 행사.</p>
        </div>
        <ul className="timeline">
          {[
            { time: 'AM 10:00', icon: <PartyPopper size={18} color="var(--maple)" />, title: '개막식 & 단풍 테이프 커팅', desc: '중앙광장에서 입주민 대표 공동 개막. 낙엽 샤워 퍼포먼스 연출.', tags: ['전체', '중앙광장'] },
            { time: 'AM 10:30', icon: <Map size={18} color="var(--maple)" />, title: '가을 보물찾기 스탬프 투어 출발', desc: '어린이들이 6개 구역을 돌며 스탬프 수집 시작. 3개 모으면 선물 증정!', tags: ['어린이', '전 구역'] },
            { time: 'AM 11:00', icon: <Dumbbell size={18} color="var(--maple)" />, title: 'AUTUMN FITNESS CHAMPIONSHIP 예선', desc: '202동 1층 헬스장 예선 시작. 버피챌린지·유연성 대결 진행.', tags: ['성인·청년', '헬스장'] },
            { time: 'PM 12:00', icon: <Utensils size={18} color="var(--maple)" />, title: '가을 먹거리 공화국 오픈', desc: '진입광장 푸드트럭 + 고구마·밤 구이 화덕 동시 오픈. 줄 설 각오 요망.', tags: ['전체', '진입광장'] },
            { time: 'PM 02:00', icon: <Mic size={18} color="var(--maple)" />, title: '주민 노래자랑 본선', desc: '중앙 메인 스테이지에서 20팀 공연. 관객 문자 투표 실시간 순위 결정!', tags: ['전체', '중앙광장'] },
            { time: 'PM 04:00', icon: <Trophy size={18} color="var(--maple)" />, title: '피트니스 결선 & 시상식', desc: '헬스장 챔피언십 결선. 중앙광장에서 시상식 + 깜짝 우승자 인터뷰!', tags: ['성인', '헬스장→중앙광장'] },
            { time: 'PM 06:00', icon: <Moon size={18} color="var(--maple)" />, title: '가을 야시장 & DJ 파티', desc: '해 지면서 야시장 + DJ 부스 전환. 가을 밤 감성 가득한 야간 축제 시작!', tags: ['청년·성인', '중앙광장'] },
            { time: 'PM 08:00', icon: <Gift size={18} color="var(--maple)" />, title: 'Day 1 마무리 & 경품 대추첨', desc: '입장 시 받은 스탬프로 경품 추첨. 1등 에어프라이어, 2등 공기청정기!', tags: ['전체', '중앙광장'] },
          ].map((item, i) => (
            <li className="tl-item" key={i}>
              <div className="tl-dot"></div>
              <div className="tl-time">{item.time}</div>
              <div className="tl-title">{item.icon} {item.title}</div>
              <div className="tl-desc">{item.desc}</div>
              <div className="tl-tags">{item.tags.map(t => <span className="tl-tag" key={t}>{t}</span>)}</div>
            </li>
          ))}
        </ul>
      </section>

      <hr className="divider" />

      {/* 예산 */}
      <div className="budget-section" id="budget">
        <div className="budget-inner">
          <div className="section-header">
            <div className="section-num white-section-num">BUDGET</div>
            <h2 className="section-title white-section-title">
              <span className="section-title-inner" style={{ color: 'white' }}>필요 예산 상세 내역</span>
              <Banknote size={36} color="var(--amber)" />
            </h2>
            <p className="section-desc white-section-desc">2일간 총 운영 기준. 관리비 예비예산 + 외부 후원 + 자비 부담 3가지 소스로 구성.</p>
          </div>
          <div className="budget-grid">
            {[
              {
                cls: 'maple', icon: <Mic size={22} />, name: '무대 & 음향 장비', total: '1,200,000원',
                rows: [['이동식 야외 무대 임대 (2일)', '600,000원'], ['PA 음향 시스템 + 마이크 임대', '400,000원'], ['조명 세트 (스팟 4대)', '200,000원']]
              },
              {
                cls: 'amber', icon: <Trophy size={22} />, name: '경품 & 시상', total: '1,500,000원',
                rows: [['대추첨 1등 에어프라이어', '150,000원'], ['대추첨 2등 공기청정기', '100,000원'], ['헬스 챔피언십 상금·상품권', '280,000원'], ['노래자랑 시상 (1~3위)', '150,000원'], ['스탬프 투어 어린이 선물', '200,000원'], ['참가자 전원 굿즈 (단백질바 등)', '620,000원']]
              },
              {
                cls: 'forest', icon: <Tent size={22} />, name: '부스 & 체험 운영', total: '900,000원',
                rows: [['에어 바운스 임대 (어린이존)', '300,000원'], ['드라이플라워·화분 재료비', '200,000원'], ['낙엽 아트·캘리그라피 재료비', '120,000원'], ['페이스 페인팅 재료비', '80,000원'], ['포토부스 프린터 임대', '200,000원']]
              },
              {
                cls: 'blue', icon: <Utensils size={22} />, name: '음식 & 기자재', total: '600,000원',
                rows: [['화덕·고구마·밤 재료비', '200,000원'], ['운영진 식대 (2일 20명)', '200,000원'], ['음료·다과 (어르신·어린이 무료)', '200,000원']]
              },
              {
                cls: 'purple', icon: <Megaphone size={22} />, name: '홍보 & 인쇄물', total: '350,000원',
                rows: [['A3 포스터 100매 출력', '80,000원'], ['현수막 4개 제작', '160,000원'], ['스탬프 카드 200매 인쇄', '50,000원'], ['입장 팔찌·스티커 제작', '60,000원']]
              },
              {
                cls: 'red', icon: <ShieldCheck size={22} />, name: '운영진 & 기타 비용', total: '450,000원',
                rows: [['운영진 조끼·명찰 제작 (20명)', '200,000원'], ['DJ 섭외비 (토요일 저녁)', '150,000원'], ['예비비 (돌발상황 대비)', '100,000원']]
              },
            ].map((card, i) => (
              <div className="budget-card" key={i}>
                <div className="budget-cat">
                  <div className={`budget-cat-icon ${card.cls}`}>{card.icon}</div>
                  <div>
                    <div className="budget-cat-name">{card.name}</div>
                    <div className="budget-cat-total">소계: {card.total}</div>
                  </div>
                </div>
                <div className="budget-rows">
                  {card.rows.map(([name, amt]) => (
                    <div className="budget-row" key={name}>
                      <span className="budget-row-name">{name}</span>
                      <span className="budget-row-amt">{amt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="budget-total-box">
            <div className="budget-total-left">
              <h3><Target size={20} color="white" /> 2일간 총 필요 예산</h3>
              <p>관리비 예비예산 활용 가능 / 지역 상권 후원·협찬으로<br />실 부담 50% 이하로 낮출 수 있어!</p>
            </div>
            <div className="budget-total-num">5,000,000원</div>
          </div>
          <div className="budget-tip">
            {[
              { icon: <Lightbulb size={13} />, label: '재원 마련 방법 ①', text: '단지 관리비 예비예산 활용 — 입주민 동의 절차 거쳐 2~3백만원 확보 가능' },
              { icon: <Lightbulb size={13} />, label: '재원 마련 방법 ②', text: '푸드트럭·부스 입점비 수익 활용 — 6대 × 10만원 = 약 60만원 자체 조달' },
              { icon: <Lightbulb size={13} />, label: '재원 마련 방법 ③', text: '지역 헬스용품점·마트·약국 협찬 유치 — 현수막 광고 제공으로 협찬비 확보' },
              { icon: <Scissors size={13} />, label: '절감 포인트', text: '장비 임대는 주민 중 전문가 재능 기부 활용 시 50%+ 절감 가능. 사전 공지 필수!' },
            ].map((tip, i) => (
              <div className="budget-tip-item" key={i}>
                <strong>{tip.icon} {tip.label}</strong>
                {tip.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="divider" />

      {/* 운영진 */}
      <div className="org-section" id="team">
        <div className="section-header">
          <div className="section-num">TEAM</div>
          <h2 className="section-title">
            <span className="section-title-inner">운영 조직도 &amp; 역할 배분</span>
            <GitBranch size={36} color="var(--maple)" />
          </h2>
          <p className="section-desc">총 인원 22명. 동별 자원봉사 + 청년 서포터즈 + 전문 진행자로 구성된 드림팀!</p>
        </div>

        <div className="org-chart">
          <div className="org-top">
            <div className="org-node head">
              <div className="org-node-icon"><Crown size={30} /></div>
              <div className="org-node-title">총괄 축제 위원장</div>
              <div className="org-node-role">입주민 대표 중 선출<br />전체 예산·일정·의사결정 총책임</div>
              <span className="org-node-count">1명</span>
            </div>
          </div>
          <div className="org-connector-v"></div>
          <div className="org-branches">
            {[
              { icon: <Mic size={28} />, title: '무대·행사팀', role: 'MC 섭외, 공연 진행, 이벤트 운영', count: '3명' },
              { icon: <Dumbbell size={28} />, title: '헬스 챔피언십팀', role: '202동 1층 헬스장 운영, 심판, 기록', count: '4명' },
              { icon: <FerrisWheel size={28} />, title: '어린이·가족팀', role: '스탬프 투어, 놀이터, 체험 부스', count: '4명' },
              { icon: <Utensils size={28} />, title: '푸드·외부부스팀', role: '푸드트럭 조율, 마켓 관리', count: '3명' },
              { icon: <Shield size={28} />, title: '안전·질서팀', role: '동선 통제, 안전 점검, 응급 대응', count: '4명' },
              { icon: <Camera size={28} />, title: '홍보·기록팀', role: '사진·영상 촬영, SNS 실시간 업로드', count: '3명' },
            ].map((node, i) => (
              <div className="org-node" key={i}>
                <div className="org-node-icon">{node.icon}</div>
                <div className="org-node-title">{node.title}</div>
                <div className="org-node-role">{node.role}</div>
                <span className="org-node-count">{node.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="org-detail-grid" style={{ marginTop: 60 }}>
          <div className="org-detail-card">
            <div className="odc-header">
              <div className="odc-icon"><Mic size={28} /></div>
              <div><div className="odc-title">무대 & 행사팀</div><div className="odc-count">3명 · 메인 스테이지 담당</div></div>
            </div>
            <div className="odc-members">
              <div className="odc-member"><span className="odc-member-name">팀장 1명</span><span className="odc-member-duty">전체 MC 진행, 노래자랑 심사 조율, 타임키핑</span></div>
              <div className="odc-member"><span className="odc-member-name">스태프 2명</span><span className="odc-member-duty">음향·조명 조작 보조, 참가자 대기열 관리</span></div>
            </div>
          </div>
          <div className="org-detail-card c2">
            <div className="odc-header">
              <div className="odc-icon"><Dumbbell size={28} /></div>
              <div><div className="odc-title">헬스 챔피언십팀</div><div className="odc-count">4명 · 202동 1층 헬스장 담당</div></div>
            </div>
            <div className="odc-members">
              <div className="odc-member"><span className="odc-member-name">총괄 심판 1명</span><span className="odc-member-duty">종목별 규정 관리, 결과 최종 확인</span></div>
              <div className="odc-member"><span className="odc-member-name">종목A 담당 1명</span><span className="odc-member-duty">데드리프트·버피챌린지 예선 진행·기록</span></div>
              <div className="odc-member"><span className="odc-member-name">종목B 담당 1명</span><span className="odc-member-duty">유연성·런지 예선 진행·기록</span></div>
              <div className="odc-member"><span className="odc-member-name">시니어 전담 1명</span><span className="odc-member-duty">어르신 체력측정, 안전 모니터링</span></div>
            </div>
          </div>
          <div className="org-detail-card c3">
            <div className="odc-header">
              <div className="odc-icon"><FerrisWheel size={28} /></div>
              <div><div className="odc-title">어린이 & 가족팀</div><div className="odc-count">4명 · 놀이터 3곳 + 체험 부스</div></div>
            </div>
            <div className="odc-members">
              <div className="odc-member"><span className="odc-member-name">팀장 1명</span><span className="odc-member-duty">스탬프 투어 전체 조율, 어린이 안전 총책</span></div>
              <div className="odc-member"><span className="odc-member-name">놀이터 담당 2명</span><span className="odc-member-duty">어린이놀이터×2 스탬프 스테이션 운영</span></div>
              <div className="odc-member"><span className="odc-member-name">유아 전담 1명</span><span className="odc-member-duty">유아놀이터 + 보육시설 연계 안전 관리</span></div>
            </div>
          </div>
          <div className="org-detail-card c4">
            <div className="odc-header">
              <div className="odc-icon"><Utensils size={28} /></div>
              <div><div className="odc-title">푸드 & 외부 부스팀</div><div className="odc-count">3명 · 진입광장 + 플리마켓</div></div>
            </div>
            <div className="odc-members">
              <div className="odc-member"><span className="odc-member-name">팀장 1명</span><span className="odc-member-duty">푸드트럭 계약·배치, 플리마켓 입점 관리</span></div>
              <div className="odc-member"><span className="odc-member-name">현장 스태프 2명</span><span className="odc-member-duty">화덕 부스 운영, 부스 물품 정리·보충</span></div>
            </div>
          </div>
          <div className="org-detail-card c5">
            <div className="odc-header">
              <div className="odc-icon"><Shield size={28} /></div>
              <div><div className="odc-title">안전 & 질서팀</div><div className="odc-count">4명 · 동선 통제 + 응급 대응</div></div>
            </div>
            <div className="odc-members">
              <div className="odc-member"><span className="odc-member-name">안전팀장 1명</span><span className="odc-member-duty">전체 동선 지도 작성, 응급 연락망 관리</span></div>
              <div className="odc-member"><span className="odc-member-name">입구 통제 1명</span><span className="odc-member-duty">진입광장 차량 통제, 방문객 안내</span></div>
              <div className="odc-member"><span className="odc-member-name">순찰 스태프 2명</span><span className="odc-member-duty">2시간 교대 단지 전체 순찰, 돌발상황 대응</span></div>
            </div>
          </div>
          <div className="org-detail-card c6">
            <div className="odc-header">
              <div className="odc-icon"><Camera size={28} /></div>
              <div><div className="odc-title">홍보 & 기록팀</div><div className="odc-count">3명 · 청년 서포터즈 중심</div></div>
            </div>
            <div className="odc-members">
              <div className="odc-member"><span className="odc-member-name">사진 담당 1명</span><span className="odc-member-duty">DSLR 현장 촬영, 주요 이벤트 포착</span></div>
              <div className="odc-member"><span className="odc-member-name">영상 담당 1명</span><span className="odc-member-duty">유튜브·릴스용 영상 촬영, 당일 편집</span></div>
              <div className="odc-member"><span className="odc-member-name">SNS 담당 1명</span><span className="odc-member-duty">단지 카톡방·인스타 실시간 업로드</span></div>
            </div>
          </div>
        </div>

        <div className="org-summary">
          {[['1', '총괄 위원장'], ['6', '팀 구성'], ['21', '운영 스태프'], ['22', '총 인원'], ['2일', '운영 기간']].map(([num, label]) => (
            <div key={label}>
              <div className="org-sum-num">{num}</div>
              <div className="org-sum-label">{label}</div>
            </div>
          ))}
        </div>
      </div>

      <hr className="divider" />

      {/* 장소 맵 */}
      <section>
        <div className="section-header">
          <h2 className="section-title">
            <span className="section-title-inner">단지 전체 가을 축제 맵</span>
            <MapPin size={36} color="var(--maple)" />
          </h2>
          <p className="section-desc">배치도 속 모든 시설 100% 활용 — 빈 공간 없이 꽉 채웠어!</p>
        </div>
        <div className="map-container">
          <div className="map-grid">
            {[
              { icon: <Mic size={28} />, name: '중앙광장 (포레스쿼어)', zone: 'MAIN STAGE' },
              { icon: <Dumbbell size={28} />, name: '202동 1층 헬스장', zone: 'FITNESS' },
              { icon: <Dumbbell size={28} />, name: '헬스장(어린이놀이터 앞)', zone: 'FITNESS' },
              { icon: <Leaf size={28} />, name: '정감의 뜰', zone: 'HEALING' },
              { icon: <Activity size={28} />, name: '뻥뻥가든', zone: 'SPORTS' },
              { icon: <Leaf size={28} />, name: '김성초화원', zone: 'AUTUMN MKT' },
              { icon: <FerrisWheel size={28} />, name: '어린이놀이터 ×2', zone: "KID'S ZONE" },
              { icon: <Baby size={28} />, name: '유아놀이터', zone: 'BABY ZONE' },
              { icon: <Utensils size={28} />, name: '진입광장', zone: 'FOOD' },
            ].map((pin, i) => (
              <div className="map-pin" key={i}>
                <div className="map-pin-icon">{pin.icon}</div>
                <div className="map-pin-name">{pin.name}</div>
                <div className="map-pin-zone">{pin.zone}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <h2>우리 동네, 우리가 만드는 가을 축제</h2>
        <p>기획부터 운영까지 입주민 주도로 만드는 진짜 동네 축제.<br />매년 더 크게, 더 뜨겁게 성장시켜 나가자!</p>
        <div className="footer-chips">
          <div className="footer-chip"><Calendar size={13} /> 2026년 10월 17~18일</div>
          <div className="footer-chip"><MapPin size={13} /> 포레스쿼어 단지 전체</div>
          <div className="footer-chip"><Banknote size={13} /> 총 예산 500만원</div>
          <div className="footer-chip"><Users size={13} /> 운영진 22명</div>
          <div className="footer-chip"><Dumbbell size={13} /> 헬스 챔피언십</div>
          <div className="footer-chip"><Leaf size={13} /> 가을 대폭발 에디션</div>
        </div>
        <p className="footer-copy">© 2026 포레스쿼어 축제 기획안 v3 — Designed for 입주민 여러분</p>
      </footer>
    </>
  )
}

export default App
