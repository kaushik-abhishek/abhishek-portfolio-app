import { useCallback, useEffect, useMemo, useState } from 'react'
import PropTypes from 'prop-types'
import {
  FiArrowLeft,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiEye,
  FiX,
} from 'react-icons/fi'
import { certifications } from '../../constants'

const primaryBtn =
  'flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-white bg-[#8245ec] rounded-lg hover:bg-purple-700 transition-colors'
const outlineBtn =
  'flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-gray-200 border border-gray-500 rounded-lg hover:border-white hover:text-white transition-colors'

const Certifications = ({ isOpen, onClose }) => {
  const [selectedId, setSelectedId] = useState(null)

  const previewable = useMemo(
    () => certifications.filter((cert) => cert.preview),
    [],
  )
  const selectedIndex = previewable.findIndex((c) => c.id === selectedId)
  const selected = selectedIndex >= 0 ? previewable[selectedIndex] : null

  const showAdjacent = useCallback(
    (step) => {
      const next =
        (selectedIndex + step + previewable.length) % previewable.length
      setSelectedId(previewable[next].id)
    },
    [previewable, selectedIndex],
  )

  // Step back from a preview first; only close the modal from the list view
  const handleClose = useCallback(() => {
    if (selectedId !== null) {
      setSelectedId(null)
      return
    }
    onClose()
  }, [selectedId, onClose])

  // Escape/arrow keys mirror the on-screen controls; background scroll is locked
  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose()
      } else if (selectedId !== null && previewable.length > 1) {
        if (e.key === 'ArrowRight') showAdjacent(1)
        if (e.key === 'ArrowLeft') showAdjacent(-1)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen, selectedId, previewable.length, handleClose, showAdjacent])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-6"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Certifications"
    >
      <div
        className="relative flex flex-col w-full max-w-5xl max-h-[92vh] rounded-2xl border border-white bg-gray-900 shadow-[0_0_30px_2px_rgba(130,69,236,0.4)] font-sans overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative shrink-0 px-12 py-5 sm:py-6 text-center border-b border-gray-700">
          {selected && (
            <button
              onClick={() => setSelectedId(null)}
              aria-label="Back to all certifications"
              className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-gray-300 hover:text-white"
            >
              <FiArrowLeft size={22} />
              <span className="hidden sm:inline text-sm">Back</span>
            </button>
          )}
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            CERTIFICATIONS
          </h2>
          <div className="w-24 h-1 bg-purple-500 mx-auto mt-2"></div>
          <button
            onClick={handleClose}
            aria-label="Close certifications"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white"
          >
            <FiX size={26} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {selected ? (
            <div className="flex flex-col items-center">
              <h3 className="text-xl sm:text-2xl font-semibold text-white text-center">
                {selected.title}
              </h3>
              <p className="text-gray-300 text-center">{selected.issuer}</p>
              <p className="text-sm text-gray-500 text-center mb-4">
                {selected.date}
              </p>

              <div className="flex items-center gap-2 sm:gap-4 w-full">
                {previewable.length > 1 && (
                  <button
                    onClick={() => showAdjacent(-1)}
                    aria-label="Previous certificate"
                    className="shrink-0 p-2 rounded-full border border-gray-500 text-gray-200 hover:border-white hover:text-white"
                  >
                    <FiChevronLeft size={22} />
                  </button>
                )}
                <div className="flex-1 flex justify-center rounded-xl bg-white p-2 sm:p-4">
                  <img
                    src={selected.preview}
                    alt={`${selected.title} certificate`}
                    className="max-h-[50vh] sm:max-h-[58vh] w-auto max-w-full object-contain"
                  />
                </div>
                {previewable.length > 1 && (
                  <button
                    onClick={() => showAdjacent(1)}
                    aria-label="Next certificate"
                    className="shrink-0 p-2 rounded-full border border-gray-500 text-gray-200 hover:border-white hover:text-white"
                  >
                    <FiChevronRight size={22} />
                  </button>
                )}
              </div>

              <p className="mt-3 text-xs text-gray-500">
                {selectedIndex + 1} / {previewable.length}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full sm:w-auto">
                <button
                  onClick={() => setSelectedId(null)}
                  className={outlineBtn}
                >
                  <FiArrowLeft /> All certifications
                </button>
                {selected.link && (
                  <a
                    href={selected.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={primaryBtn}
                  >
                    Verify Credential <FiExternalLink />
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col h-full p-4 sm:p-5 rounded-2xl border border-white bg-gray-900 shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-20 h-16 shrink-0 bg-white rounded-md overflow-hidden p-1">
                      <img
                        src={cert.img}
                        alt={cert.issuer}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-gray-300">{cert.issuer}</p>
                      <p className="text-xs sm:text-sm text-gray-500 mt-1">
                        {cert.date}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-4">
                    {cert.preview ? (
                      <button
                        onClick={() => setSelectedId(cert.id)}
                        className={primaryBtn}
                      >
                        <FiEye /> Preview
                      </button>
                    ) : (
                      <button
                        disabled
                        title="Preview not available"
                        className={`${primaryBtn} opacity-40 cursor-not-allowed hover:bg-[#8245ec]`}
                      >
                        <FiEye /> Preview
                      </button>
                    )}
                    {cert.link ? (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={outlineBtn}
                      >
                        Verify <FiExternalLink />
                      </a>
                    ) : (
                      <span className={`${outlineBtn} opacity-40`}>Verify</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

Certifications.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
}

export default Certifications
