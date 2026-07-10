import {
  ResponsiveContainer,
  LineChart, Line,
  BarChart, Bar,
  AreaChart, Area,
  XAxis, YAxis,
  CartesianGrid, Tooltip,
  Legend,
} from 'recharts'
import { CHART_COLORS } from '../../utils/constants'

// ── Charts ────────────────────────────────────────────────────────────────────
// A unified chart component wrapping Recharts.
// Supports 'line', 'bar', and 'area' chart types.

/**
 * @param {string}   type     - 'line' | 'bar' | 'area'
 * @param {object[]} data     - Array of data objects, e.g. [{ name: 'Mon', value: 12 }]
 * @param {object[]} series   - Array of { key, label, color } to render as lines/bars
 * @param {string}   xKey    - Key used for X-axis (default 'name')
 * @param {number}   height  - Chart height in px (default 280)
 * @param {string}   title   - Optional chart title
 */
function Charts({
  type    = 'line',
  data    = [],
  series  = [{ key: 'value', label: 'Value', color: CHART_COLORS.primary }],
  xKey    = 'name',
  height  = 280,
  title   = '',
}) {
  const gridColor    = 'var(--color-border)'
  const textColor    = 'var(--color-text-muted)'
  const tooltipStyle = {
    backgroundColor: 'var(--color-surface)',
    border:          '1px solid var(--color-border)',
    borderRadius:    '8px',
    color:           'var(--color-text)',
    fontSize:        '12px',
    boxShadow:       'var(--shadow-md)',
  }

  const commonProps = {
    data,
    margin: { top: 8, right: 16, left: 0, bottom: 0 },
  }

  const commonChildren = (
    <>
      <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
      <XAxis dataKey={xKey} tick={{ fill: textColor, fontSize: 11 }} axisLine={false} tickLine={false} />
      <YAxis tick={{ fill: textColor, fontSize: 11 }} axisLine={false} tickLine={false} />
      <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'var(--color-surface-raised)' }} />
      <Legend wrapperStyle={{ fontSize: 12, color: textColor }} />
    </>
  )

  const renderChart = () => {
    switch (type) {
      case 'bar':
        return (
          <BarChart {...commonProps}>
            {commonChildren}
            {series.map(({ key, label, color }) => (
              <Bar key={key} dataKey={key} name={label} fill={color ?? CHART_COLORS.primary} radius={[4, 4, 0, 0]} />
            ))}
          </BarChart>
        )
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <defs>
              {series.map(({ key, color }) => (
                <linearGradient key={key} id={`grad-${key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={color ?? CHART_COLORS.primary} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={color ?? CHART_COLORS.primary} stopOpacity={0}   />
                </linearGradient>
              ))}
            </defs>
            {commonChildren}
            {series.map(({ key, label, color }) => (
              <Area key={key} type="monotone" dataKey={key} name={label}
                stroke={color ?? CHART_COLORS.primary} strokeWidth={2}
                fill={`url(#grad-${key})`} dot={false} activeDot={{ r: 4 }}
              />
            ))}
          </AreaChart>
        )
      case 'line':
      default:
        return (
          <LineChart {...commonProps}>
            {commonChildren}
            {series.map(({ key, label, color }) => (
              <Line key={key} type="monotone" dataKey={key} name={label}
                stroke={color ?? CHART_COLORS.primary} strokeWidth={2}
                dot={false} activeDot={{ r: 4 }}
              />
            ))}
          </LineChart>
        )
    }
  }

  return (
    <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-5 shadow-[var(--shadow-sm)]">
      {title && (
        <h3 className="text-sm font-semibold text-[var(--color-text)] mb-4">{title}</h3>
      )}
      <ResponsiveContainer width="100%" height={height}>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  )
}

export default Charts
