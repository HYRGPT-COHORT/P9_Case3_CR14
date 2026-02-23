import React from 'react'

const Search = ({ searchTerm, onSearchChange, placeholder = "Search by summary or description..." }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <i className="bi bi-search" style={{
          position: 'absolute',
          left: '14px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: '#7f8c8d',
          fontSize: '16px',
          pointerEvents: 'none'
        }}></i>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
          style={{
            width: '100%',
            padding: '12px 14px 12px 42px',
            border: '1.5px solid #dfe4ea',
            borderRadius: '8px',
            fontSize: '14px',
            backgroundColor: '#f8f9fa',
            transition: 'all 0.3s ease',
            outline: 'none',
            color: '#2c3e50'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#2c3e50';
            e.target.style.backgroundColor = '#ffffff';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#dfe4ea';
            e.target.style.backgroundColor = '#f8f9fa';
          }}
        />
        {searchTerm && (
          <button
            onClick={() => onSearchChange('')}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              color: '#7f8c8d',
              cursor: 'pointer',
              fontSize: '18px',
              padding: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'color 0.2s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#2c3e50'}
            onMouseOut={(e) => e.target.style.color = '#7f8c8d'}
          >
            <i className="bi bi-x-circle-fill"></i>
          </button>
        )}
      </div>
    </div>
  )
}

export default Search
