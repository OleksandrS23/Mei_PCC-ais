import * as React from 'react';
import { Card, CardHeader, ListItemAvatar } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import Grid from '@mui/material/Grid';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';
import axios from 'axios'
import AlertMassage from '../components/AlertMessage'
import { Link } from 'react-router-dom';
import cors from 'cors'


const theme = createTheme();

export default class User extends React.Component {

    constructor(props) {
        super(props)
        this.state = { status: 0 }
    }

    async componentWillMount() {
        if (localStorage.token !== 'undefined') {
            this.setState({ token: localStorage.token, id: parseInt(localStorage.id) })
            try {
                axios({
                    method: 'GET',
                    //url: 'http://localhost:3002/private/me', sem gateway
                    url: 'private/me',
                    headers: {
                        'Access-Control-Allow-Headers':'Content-Type, Accept, Authorization',
                        'Access-Control-Allow-Methods':'GET, POST, PUT ,DELETE',
                        'Access-Control-Allow-Origin': '*',
                        authorization: `Bearer ${localStorage.token}`,
                        user_id: parseInt(localStorage.id)
                    },
                    data: {
                    },
                }).then((res) => {
                    console.log(res)
                    this.setState({
                        status: res.status,
                        message: `Welcome back ${res.data.name}!`,
                        key: Math.random(),
                        name: res.data.name,
                        email: res.data.email,
                        role: res.data.usertype.userRole
                    })
                }).catch((error) => {
                    console.log(error)
                    this.setState({ status: 0, message: error.message, key: Math.random() })
                })
            } catch (err) {
                console.log(err)
                this.setState({ status: 0, message: err.message, key: Math.random() })
            }
        }
    }

    handleLogout=(event)=>{
        try {
            axios({
                method: 'POST',
                url: 'http://localhost:2999/auth/private/logout',
                headers: {
                    authorization: `Bearer ${localStorage.token}`,
                },
                data: {
                },
            }).then((res) => {
                localStorage.clear()
            }).catch((error) => {
                console.log(error)
                this.setState({ status: 0, message: error.message, key: Math.random() })
            })
        } catch (err) {
            console.log(err)
            this.setState({ status: 0, message: err.message, key: Math.random() })
        }
    } 

    render() {
        if (this.state.status !== 200) {
            return (
                <ThemeProvider theme={theme}>
                    <Grid className='userGrid' container justify="center" spacing={5}>
                    {this.state.message ? <AlertMassage key={this.state.key} message={`You are not loged in`} /> : ''}
                    </Grid>
                </ThemeProvider>)
        }
        else if (this.state.status === 200) {
            return (
                <ThemeProvider theme={theme}>
                    <Grid className='userGrid' container justify="center" spacing={5}>
                        <Grid item xs={4}>
                            <Card>
                                <ListItemAvatar >
                                    <Avatar alt="Avatar" src="/static/images/undraw_page_not_found_su7k.svg" />
                                </ListItemAvatar>
                                <CardHeader
                                    title={this.state.name}
                                    subheader={`Nome`}
                                />
                                <CardHeader
                                    title={this.state.email}
                                    subheader={`Email`}
                                />
                                <CardHeader
                                    title={`${this.state.id} / ${this.state.role}`}
                                    subheader={`ID/Role`}
                                />
                            </Card>
                            <Button component={Link} onClick={this.handleLogout} to={{pathname: `/`,logout:true}} >
                                Logout
                            </Button>
                        </Grid>
                    </Grid>
                    {this.state.message ? <AlertMassage key={this.state.key} message={this.state.message} /> : ''}
                </ThemeProvider>
            );
        }
    }
}