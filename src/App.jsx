// Named import - rename
import {
  Link,
  Navigate,
  Route,
  Routes,
  useNavigate,
  useParams,
} from "react-router";
import { ColorGame } from "./pages/ColorGame";
import { Home } from "./pages/Home";
import { MovieList } from "./pages/MovieList";
import { NotFound } from "./pages/NotFound";
import "./styles.css";
import { UserList } from "./pages/UserList";
import { MovieDetails } from "./pages/MovieDetails";
import { AddMovie } from "./pages/AddMovie";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import { EditMovie } from "./EditMovie";
// import { EditMovie } from "./pages/EditMovie";

export default function App() {
  const navigate = useNavigate();

  return (
    <div className="App">
      {/* Common */}

      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" onClick={() => navigate("/")}>
            Home
          </Button>
          <Button color="inherit" onClick={() => navigate("/movies")}>
            Movies
          </Button>
          <Button color="inherit" onClick={() => navigate("/movies/new")}>
            Add Movie
          </Button>
          <Button color="inherit" onClick={() => navigate("/color-game")}>
            Color Game
          </Button>
          <Button color="inherit" onClick={() => navigate("/users")}>
            Users
          </Button>
        </Toolbar>
      </AppBar>

      <Routes>
        <Route path="films" element={<Navigate to="/movies" replace />} />
        <Route path="movies" element={<MovieList />} />
        <Route path="movies/new" element={<AddMovie />} />
        <Route path="movies/:id" element={<MovieDetails />} />
        <Route path="movies/:id/edit" element={<EditMovie />} />
        <Route path="color-game" element={<ColorGame />} />
        <Route path="users" element={<UserList />} />
        <Route path="/" element={<Home />} />
        {/* <Route path="contact/:id" element={<ContactDetails />} /> */}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
