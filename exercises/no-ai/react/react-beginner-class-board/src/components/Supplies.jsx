        const supplies = ['Laptop', 'Notebook', 'Internet', 'a program that has better instructions', 'money for a tutor']

        export default function Supplies() {
          return (
            <section className="card">
              <h2>Supplies Needed</h2>
              <ul>
                {supplies.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>
          )
        }
        