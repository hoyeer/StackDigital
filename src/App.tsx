import { Route, Switch, Redirect } from "wouter"
import { useAuth } from "./hooks/useAuth"
import { Login } from "./pages/Login"
import { Cadastro } from "./pages/Cadastro"
import { Dashboard } from "./pages/Dashboard"
import { Modulos } from "./pages/Modulos"
import { ModuloDetalhes } from "./pages/ModuloDetalhes"
import { Comunidade } from "./pages/Comunidade"
import { Premiacoes } from "./pages/Premiacoes"
import { Perfil } from "./pages/Perfil"
import { Configuracoes } from "./pages/Configuracoes"
import { MainLayout } from "./layouts/MainLayout"

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated } = useAuth()
  
  if (!isAuthenticated) {
    return <Redirect to="/" />
  }
  
  return (
    <MainLayout>
      <Component />
    </MainLayout>
  )
}

function App() {
  const { isAuthenticated } = useAuth()

  return (
    <Switch>
      <Route path="/">
        {isAuthenticated ? <Redirect to="/dashboard" /> : <Login />}
      </Route>
      <Route path="/login">
        {isAuthenticated ? <Redirect to="/dashboard" /> : <Login />}
      </Route>
      <Route path="/cadastro">
        {isAuthenticated ? <Redirect to="/dashboard" /> : <Cadastro />}
      </Route>
      <Route path="/dashboard">
        <ProtectedRoute component={Dashboard} />
      </Route>
      <Route path="/modulos">
        <ProtectedRoute component={Modulos} />
      </Route>
      <Route path="/modulos/:id">
        <ProtectedRoute component={ModuloDetalhes} />
      </Route>
      <Route path="/comunidade">
        <ProtectedRoute component={Comunidade} />
      </Route>
      <Route path="/premiacoes">
        <ProtectedRoute component={Premiacoes} />
      </Route>
      <Route path="/perfil">
        <ProtectedRoute component={Perfil} />
      </Route>
      <Route path="/configuracoes">
        <ProtectedRoute component={Configuracoes} />
      </Route>
      <Route>
        <Redirect to="/" />
      </Route>
    </Switch>
  )
}

export default App

