
function App() {
  return (
    <main>
      <section className="section section-dark">
        <div className="container">
          <p className="mono-label">
            01 / Introduction
          </p>

          <h1 style={{ marginTop: '32px' }}>
            Software
            <br />
            Engineer.
          </h1>

          <p
            className="mono-label"
            style={{ marginTop: '24px' }}
          >
            Full-stack / Backend / Automation
          </p>

          <p
            style={{
              maxWidth: '450px',
              marginTop: '24px',
              color: 'var(--color-muted-light)',
            }}
          >
            I build reliable software, scalable systems
            and tools that solve real-world problems.
          </p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <p className="mono-label">
            02 / Experience
          </p>

          <hr
            className="divider"
            style={{ margin: '24px 0 40px' }}
          />

          <h2>
            Professional
            <br />
            Experience.
          </h2>

          <h3 style={{ marginTop: '32px' }}>
            Ontario Public Service
          </h3>

          <p style={{ marginTop: '12px' }}>
            Ministry of Public and Business Service Delivery and Procurement
          </p>
        </div>
      </section>
    </main>
  );
}

export default App;
