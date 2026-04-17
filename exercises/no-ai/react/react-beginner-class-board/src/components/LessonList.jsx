        const lessons = [
          'Grok',
          'Claude',
          'Html Intro',
          'Get a tutor'
        ]

        export default function LessonList() {
          return (
            <section className="card">
              <h2>You need the following:</h2>
              <ul>
                {lessons.map((lesson, index) => (
                  <li key={index}>{lesson}</li>
                ))}
              </ul>
            </section>
          )
        }
        