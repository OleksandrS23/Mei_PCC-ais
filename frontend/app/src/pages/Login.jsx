import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Link as ReactLink, Redirect } from 'react-router-dom'
import AlertMassage from '../components/AlertMessage'
import axios from 'axios'
import jwt_decode from 'jwt-decode';

function Copyright(props) {
  return (
    <Typography variant="body2" color="text.secondary" align="center" {...props}>
      {'Copyright © '}
      <Link color="inherit" href="">
        PATI
      </Link>{' '}
      {new Date().getFullYear()}
      {'.'}
    </Typography>
  );
}

const theme = createTheme();

export default class Login extends React.Component {
  constructor(props) {
    super(props)
    this.state = { auth: 0 , key:0 }
  }

  async componentWillMount() {
    if(this.props.location.logout){
      localStorage.clear()
    }
    if (localStorage.token !== undefined) {
      try{
        this.setState({ auth: parseInt(localStorage.auth), token: localStorage.token, id: parseInt(localStorage.id) })
      }catch(err){
        this.setState({ auth: 0, token: '', id: '', message: err.message, key:Math.random()})
      }
    }
  }

  handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
        axios({
            method:'POST',
            //url: 'http://localhost:3001/login', sem gateway
            url: 'http://localhost:2999/auth/public/login',
            headers: {},
            data: {
                email: data.get('email'),
                password: data.get('password')
            },
        }).then((res)=>{
          console.log(res)
          const decoded= jwt_decode(res.data.token)
          localStorage.setItem('id', decoded.user_id)
          localStorage.setItem('token', res.data.token)
          localStorage.setItem('auth', 1)
          this.setState({auth:1, token:res.data.token, id:decoded.user_id, message: "Success",key:Math.random()})

        }).catch((error)=>{
          var parser = new DOMParser();
          var htmlDoc = parser.parseFromString(error.request.responseText, 'text/html');
          console.log(htmlDoc.getElementsByTagName('pre')[0].innerText)
          this.setState({ auth: 0, token: '', id: '', message: error.message, key:Math.random()})
        })
    } catch (err) {
      this.setState({ auth: 0, token: '', id: '', message: err.message, key:Math.random()})
    }
  };

  render() {
    if (this.state.auth === 1) {
      return (
        <Redirect to={{ pathname: `/user/id=${this.state.id}`, state: { params: { token: this.state.token, auth: this.state.auth } } }}></Redirect>
      )
    }
    else {
      return (
        <ThemeProvider theme={theme}>
          <Grid container component="main" sx={{ height: '100vh' }}>
            <CssBaseline />
            <Grid
              item
              xs={false}
              sm={4}
              md={7}
              sx={{
                backgroundImage: 'url(https://source.unsplash.com/random)',
                backgroundRepeat: 'no-repeat',
                backgroundColor: (t) =>
                  t.palette.mode === 'light' ? t.palette.grey[50] : t.palette.grey[900],
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
              <Box
                sx={{
                  my: 8,
                  mx: 4,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
                  <LockOutlinedIcon />
                </Avatar>
                <Typography component="h1" variant="h5">
                  Sign in
                </Typography>
                <Box component="form" noValidate onSubmit={this.handleSubmit} sx={{ mt: 1 }}>
                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    id="email"
                    label="Email Address"
                    name="email"
                    autoComplete="email"
                    autoFocus
                  />
                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    name="password"
                    label="Password"
                    type="password"
                    id="password"
                    autoComplete="current-password"
                  />
                  <FormControlLabel
                    control={<Checkbox value="remember" color="primary" />}
                    label="Remember me"
                  />
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    sx={{ mt: 3, mb: 2 }}
                  >
                    Sign In
                  </Button>
                  {this.state.message ? <AlertMassage key={this.state.key} message={this.state.message} /> :''}
                  <Grid container>
                    <Grid item xs>
                      <Link href="#" variant="body2">
                        Forgot password?
                      </Link>
                    </Grid>
                    <Grid item>
                      <ReactLink to='/register' variant="body2">
                        {"Don't have an account? Sign Up"}
                      </ReactLink>
                    </Grid>
                  </Grid>
                  <Copyright sx={{ mt: 5 }} />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </ThemeProvider>
      );
    }
  }
}