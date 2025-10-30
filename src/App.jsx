import ControlledComponent from './components/ControlledForm'
import UncontrolledComponent from './components/UncontrolledForm'
import Posts from './components/Posts'

const App = () => {
  return (
    <div className="app-wrapper">
    <div
      className="d-flex justify-content-center align-items-start min-vh-100 bg-light"
      style={{ paddingTop: '40px' }}
    >
      <div
        className="px-3 w-100"
        style={{
          maxWidth: '960px',
          margin: '0 auto',
        }}
      >
        <h1 className="text-center mb-5">Форми в React</h1>

        <div className="row g-4">
          <div className="col-md-6">
            <div className="card p-4 shadow-sm w-100">
              <h2 className="card-title">Контрольована форма</h2>
              <ControlledComponent />
            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-4 shadow-sm w-100">
              <h2 className="card-title">Неконтрольована форма</h2>
              <UncontrolledComponent />
            </div>
          </div>

          <div className="col-12">
            <div
              className="card p-4 shadow-sm w-100"
              style={{ minHeight: '320px' }}
            >
              <h2 className="card-title">Пости</h2>
              <Posts />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
};

export default App