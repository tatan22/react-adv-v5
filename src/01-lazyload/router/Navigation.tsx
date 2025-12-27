import { Link, Redirect, Route, Switch, useRouteMatch } from "react-router-dom";
import { LazyPage1, LazyPage2, LazyPage3 } from "../pages";

export const Navigation = () => {
	/**
	 * Muy parecido al Navigation de la carpeta routes pero sin Router
	 */
	const { path, url } = useRouteMatch();
	return (
		<>
			<h2>LazyLayout - Pages</h2>
			<ul className="">
				<li>
					<Link to={`${url}/lazy1`}>Lazy Page 1</Link>
				</li>
				<li>
					<Link to={`${url}/lazy2`}>Lazy Page 2</Link>
				</li>
				<li>
					<Link to={`${url}/lazy3`}>Lazy Page 3</Link>
				</li>
			</ul>
			<Switch>
				<Route exact path={`${path}/lazy1`}>
					<LazyPage1 />
				</Route>
				<Route exact path={`${path}/lazy2`}>
					<LazyPage2 />
				</Route>
				<Route exact path={`${path}/lazy3`}>
					<LazyPage3 />
				</Route>

				{/* <Route exact path={`${path}/*`}>
					<LazyPage1 />
				</Route> */}

        <Redirect to={`${path}/lazy1`} /> {/* Redirigir a la primera ruta  como ruta por defecto*/}

			</Switch>
		</>
	);
};
