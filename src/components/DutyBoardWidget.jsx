import { useEffect, useState } from 'react'

const days = [
  { name: 'Monday', date: 'Oct 23' },
  { name: 'Tuesday', date: 'Oct 24' },
  { name: 'Wednesday', date: 'Oct 25' },
  { name: 'Thursday', date: 'Oct 26' },
  { name: 'Friday', date: 'Oct 27' },
  { name: 'Saturday', date: 'Oct 28' },
  { name: 'Sunday', date: 'Oct 29' },
]

const shifts = [
  { id: 'Morning', label: 'Shift 1: Morning', time: '(06:00 - 14:00)', rowClasses: ' bg-blue-300 text-black tracking-normal' },
  { id: 'Evening', label: 'Shift 2: Evening', time: '(14:00 - 22:00)', rowClasses: 'bg-green-300 text-black tracking-normal' },
  { id: 'Night', label: 'Shift 3: Night', time: '(22:00 - 06:00)', rowClasses: 'bg-gray-300 text-black tracking-normal' },
]

const staffMembers = [
  'Alex Morgan', 'Jamie Chen', 'Taylor Singh', 'Riley Adams',
  'Morgan Lee', 'Jordan Patel', 'Casey Brooks', 'Sam Rivera',
]

const cellBaseClasses =
  'flex min-h-[102px] w-full items-center justify-center px-3 text-sm font-medium transition tracking-normal'

const DutyBoardWidget = () => {
  const [roster, setRoster] = useState({})
  const [activeCell, setActiveCell] = useState(null)
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0, width: 0 })

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (
        !event.target.closest('[data-duty-cell]') &&
        !event.target.closest('[data-duty-dropdown]')
      ) {
        setActiveCell(null)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [])

  const handleCellClick = (cellKey, buttonEl) => {
    if (activeCell === cellKey) {
      setActiveCell(null)
      return
    }
    const rect = buttonEl.getBoundingClientRect()
    setDropdownPos({
      top: rect.bottom + window.scrollY + 8,
      left: rect.left + window.scrollX,
      width: rect.width,
    })
    setActiveCell(cellKey)
  }

  const handleAssign = (cellKey, staffName) => {
    setRoster((r) => {
      const current = r[cellKey] || []
      const already = current.includes(staffName)
      return {
        ...r,
        [cellKey]: already
          ? current.filter((s) => s !== staffName)
          : [...current, staffName],
      }
    })
  }

  return (
    <section className="min-h-screen bg-white px-4 py-8 sm:px-6 lg:px-8">

      <div className="texts-section flex flex-col justify-center items-center">
        <h2 className="font-medium text-gray-500 text-xl py-2">DUTY BOARD</h2>
        <h3 className="font-semibold text-black pb-1 text-3xl">WEEKLY ROSTER</h3>
        <h2 className="font-medium text-gray-500 text-xl py-2">OCT 23 - 29</h2>
      </div>

      <div className="mx-auto w-full my-2 rounded-lg border border-[#8F8F8F] bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
        <div className="rounded-lg overflow-x-auto">
          <div className="min-w-[1120px]">

            {/* Header */}
            <div className="rounded-t-lg grid grid-cols-[180px_repeat(7,minmax(140px,1fr))] border-b border-[#8F8F8F] bg-gray-100">
              <div className="border-r border-[#8F8F8F] bg-gray-100 px-4 py-4" />
              {days.map((day) => (
                <div
                  key={day.name}
                  className="flex flex-col border-r border-[#8F8F8F] last:border-r-0 h-[70px] px-4 py-1 text-sm text-center font-semibold text-slate-700 justify-center items-center"
                >
                  <p className="font-bold">{day.name}</p>
                  <p className="font-normal">{day.date}</p>
                </div>
              ))}
            </div>

            {/* Rows */}
            <div className="divide-y divide-[#8F8F8F]">
              {shifts.map((shift) => (
                <div
                  key={shift.id}
                  className="grid grid-cols-[180px_repeat(7,minmax(140px,1fr))]"
                >
                  {/* Shift label */}
                  <div
                    className={`text-lg flex flex-col justify-center gap-1 border-r border-[#8F8F8F] px-4 py-5 text-center font-semibold ${shift.rowClasses}`}
                  >
                    <span>{shift.label}</span>
                    <span className="text-[15px] font-medium uppercase tracking-[0.2em] opacity-90 tracking-normal text-center">
                      {shift.time}
                    </span>
                  </div>

                  {/* Day cells */}
                  {days.map((day) => {
                    const cellKey = `${day.name}-${shift.id}`
                    const assignees = roster[cellKey] || []
                    const isActive = activeCell === cellKey
                    const cellBg =
                      shift.id === 'Morning'
                        ? 'bg-blue-100'
                        : shift.id === 'Evening'
                        ? 'bg-green-100'
                        : 'bg-gray-100'

                    return (
                      <div
                        key={cellKey}
                        className={`relative border-r border-[#8F8F8F] last:border-r-0 p-3 ${cellBg}`}
                      >
                        <button
                          type="button"
                          data-duty-cell
                          aria-haspopup="menu"
                          aria-expanded={isActive}
                          aria-label={`Assign staff for ${day.name} ${shift.label}`}
                          onClick={(e) => handleCellClick(cellKey, e.currentTarget)}
                          className={`${cellBaseClasses} ${cellBg} ${
                            assignees.length > 0
                              ? 'text-black'
                              : 'text-gray-500 hover:text-indigo-700'
                          }`}
                        >
                          {assignees.length > 0 ? (
                            <div className="flex flex-col gap-1 w-full">
                              {assignees.map((name) => (
                               <span
  key={name}
  className="flex flex-row h-[40px] w-full bg-white rounded-md justify-evenly items-center shadow-lg px-1"

>
    
       <div className="w-[35px] h-[35px] shrink-0">
    <img
      src="/images/user-image.png"
      alt=""
      className="rounded-full w-full h-full object-cover"
    />
    </div>
  <div className="text-xs font-medium truncate">
    {name}

  </div>
</span>
                              ))}
                            </div>
                          ) : (
                            <div className="flex flex-col justify-center items-center gap-2">
                              <div className="flex flex-row justify-center gap-1">
                                <i style={{ color: '#2A2A2A' }} className="far fa-user" />
                                <i style={{ color: '#2A2A2A' }} className="fas fa-plus" />
                              </div>
                              <div className="flex flex-row justify-center items-center gap-1">
                                {/* <i style={{ color: '#2A2A2A' }} className="fas fa-plus" /> */}
                                <span style={{ color: '#2A2A2A' }} className="text-sm">Assign</span>
                              </div>
                            </div>
                          )}
                        </button>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Dropdown */}
      {activeCell && (
        <div
          data-duty-dropdown
          style={{
            position: 'absolute',
            top: dropdownPos.top,
            left: dropdownPos.left,
            width: dropdownPos.width,
            zIndex: 9999,
          }}
          className="rounded-xl border border-[#8F8F8F] bg-white p-2 shadow-xl"
        >
          <p className="px-2 pb-2 pt-1 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
            Assign staff
          </p>
          <div className="max-h-56 space-y-1 overflow-auto pr-1">
            {staffMembers.map((staffName) => {
              const isAssigned = (roster[activeCell] || []).includes(staffName)
              return (
                <button
                  key={staffName}
                  type="button"
                  onClick={() => handleAssign(activeCell, staffName)}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition flex items-center justify-between ${
                    isAssigned
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'
                  }`}
                >
                  {staffName}
                  {isAssigned && (
                    <i className="fas fa-check text-indigo-500 text-xs" />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

    </section>
  )
}

export default DutyBoardWidget