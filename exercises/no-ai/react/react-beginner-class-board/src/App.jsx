        import Header from './components/Header'
        import LessonList from './components/LessonList'
        import Supplies from './components/Supplies'
        import Footer from './components/Footer'

        export default function App() {
          return (
            <div className="app-shell">
              <Header />
              <section className="card">
                <h2>Editing Overview</h2>
                <p>We are not learning very much and cannot work without Ai</p>
              </section>
              <LessonList />
              <Supplies />
              <Footer />
            </div>
          )
        }
        