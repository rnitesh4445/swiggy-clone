
import './App.css'
import Header from './Components/Header';
import { USerContextProvider } from './Components/ContextAPI/UserContext';
import Home from './Components/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Restaurant_Menu from './Components/Restaurant_Menu';
import {Provider} from 'react-redux';
import AppStore from './Components/Util/AppStore';
import Cart from './Components/Cart';
function App() {


  return (
    <>
      <Provider store={AppStore}>
        <USerContextProvider>
          <BrowserRouter>
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu/:id" element={<Restaurant_Menu />} />
              <Route path="/cart" element={<Cart/>} />
            </Routes>
          </BrowserRouter>
        </USerContextProvider>
      </Provider>
    </>
  );
}

export default App
