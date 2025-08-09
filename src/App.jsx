


import CardList from "./components/CardList"
import Cart from "./components/Cart"
import FilterList from "./components/FilterList"
import Footer from "./components/Footer"
import Header from "./components/header"

function App() {

  return (
    <>
      <Header />
      <main>
        <FilterList />
        <section className="wrapper">
          <div className="container">
            <div className="wrapper-inner">
              <Cart />
              <CardList />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App