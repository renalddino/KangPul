const formatRp = (price) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price)
}

const formatDate = (date) => {
    if (!date) return '-'
    let text = String(date)
    if (text.length === 10) text += 'T00:00:00'
    return new Date(text).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

const shortText = (text, limit = 90) => {
    if (!text) return ''
    return text.length > limit ? text.slice(0, limit) + '...' : text
}

module.exports = {formatRp, formatDate, shortText}
