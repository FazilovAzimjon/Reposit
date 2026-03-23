import React, { useEffect, useState } from 'react'
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Button, TextField } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import axios from 'axios';
import { Modal } from 'antd';
const App = () => {
  const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };
  let [select, sewtselect] = useState("")
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true)
  const showLoading = () => {
    setOpen(true);
    setLoading(true);

    // Simple loading mock. You should add cleanup logic in real world.
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };
  
  const rows = [
    createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
    createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
    createData('Eclair', 262, 16.0, 24, 6.0),
    createData('Cupcake', 305, 3.7, 67, 4.3),
    createData('Gingerbread', 356, 16.0, 49, 3.9),
  ];
  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: theme.palette.common.black,
      color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
    },
  }));

  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
      backgroundColor: theme.palette.action.hover,
    },
    // hide last border
    '&:last-child td, &:last-child th': {
      border: 0,
    },
  }));
  function createData(name, calories, fat, carbs, protein) {
    return { name, calories, fat, carbs, protein };
  }
  let [data, setdata] = useState([])
  let [search, setserch] = useState("")
  let api = "http://localhost:3000/data"
  async function get() {
    try {
      let { data } = await axios.get(api)
      setdata(data)
    } catch (error) {
      console.error(error);
    }
  }
  async function deletuser(id) {
    try {
      await axios.delete(`${api}/${id}`)
      get()
    } catch (error) {
      console.error(error);
    }
  }
  async function checuser(user) {
    try {
      await axios.put(`${api}/${user.id}`,
        {
          ...user,
          status: !user.status
        }
      )
      get()
    } catch (error) {
      console.error(error);
    }
  }
  async function serch(text) {
    try {
      if (text == "") {
        get()
      }
      else {
        let { data } = await axios.get(`${api}?name=${text}`)
        setdata(data)
      }
    } catch (error) {
      console.error(error);

    }
  }
  async function selectt(text) {
    try {
      if (text == "") {
        get()
      }
      else {
        let { data } = await axios.get(`${api}?status=${text}`)
        setdata(data)
      }
    } catch (error) {
      console.error(error);

    }
  }
  let handlesumbit = async (event) => {
    event.preventDefault()
    let newuser = {
      name: event.target["name"].value,
      Age: event.target["Age"].value,
      class: event.target["Class"].value,
      location: event.target["Location"].value,
    }
    try {
      await axios.post(api, newuser)
      get()
    } catch (error) {
      console.error(error);

    }
  }
  useEffect(() => {
    get()
  }, [])
  let handlesumbitedit = async () => {
    let newuser = {
      id: idx,
      name: name,
      Age: age,
      class: classs,
      location: location,
    }
    console.log(newuser);

    try {
      await axios.put(`${api}/${idx}`, newuser)
      get()
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", width: "90%", margin: "auto", justifyContent: 'space-between', marginTop: "50px" }}>
        <div style={{ display: "flex", width: "50%", gap: "10px" }}>
          <TextField value={search} onChange={(e) => { setserch(e.target.value), serch(e.target.value) }} id="outlined-basic" label="Search" placeholder='Search' variant="outlined" />
          <Box sx={{ width: "50%" }}>
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Sattus</InputLabel>
              <Select
                sx={{ width: "50%" }}
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={select}
                label="Age"
                onChange={(e) => { sewtselect(e.target.value), selectt(e.target.value) }}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="true">Active</MenuItem>
                <MenuItem value="false">Inactive</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </div>
        <Button color='secondary' variant='contained' type="primary" onClick={showLoading}>
          Add user
        </Button>
        <Modal
          title={<p>Loading Modal</p>}
          footer={
            <Button type="primary" onClick={showLoading}>
              Reload
            </Button>
          }
          loading={loading}
          open={open}
          onCancel={() => setOpen(false)}
        >
          <form onSubmit={handlesumbit} style={{ display: "flex", flexDirection: "column", gap: '10px' }} action="">
            <TextField name='name' placeholder='Name' id="outlined-basic" label="Name" variant="outlined" />
            <TextField name='Age' placeholder='Age' id="outlined-basic" label="Age" variant="outlined" />
            <TextField name='Class' placeholder='Age' id="outlined-basic" label="Class" variant="outlined" />
            <TextField name='Location' placeholder='Age' id="outlined-basic" label="Location" variant="outlined" />
            <Button type='submit' variant="contained" color='primary'>Save</Button>
          </form>
        </Modal>
      </div >
      <TableContainer sx={{ width: "90%", margin: "auto", marginTop: "50px" }}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell sx={{ textAlign: "start" }}>
                <Checkbox {...label} defaultChecked />
              </StyledTableCell>
              <StyledTableCell sx={{ textAlign: "start" }} >Name</StyledTableCell>
              <StyledTableCell sx={{ textAlign: "start" }} align="right">Class</StyledTableCell>
              <StyledTableCell sx={{ textAlign: "start" }} align="right">Status</StyledTableCell>
              <StyledTableCell sx={{ textAlign: "start" }} align="right">Email</StyledTableCell>
              <StyledTableCell sx={{ textAlign: "start" }} align="right">Action</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row) => (
              <StyledTableRow key={row.id}>
                <StyledTableCell sx={{ textAlign: "start" }} align="right">
                  <Checkbox onClick={() => checuser(row)} {...label} checked={row.status} />
                </StyledTableCell>
                <StyledTableCell sx={{ textAlign: "start" }} align="right">{row.name}</StyledTableCell>
                <StyledTableCell sx={{ textAlign: "start" }} align="right">{row.class}</StyledTableCell>
                <StyledTableCell sx={{ textAlign: "start" }} align="right">{row.status ? "Active" : "Inactive"}</StyledTableCell>
                <StyledTableCell sx={{ textAlign: "start" }} align="right">{row.email}</StyledTableCell>
                <StyledTableCell sx={{ textAlign: "start",display:"flex",justifyContent:"start",gap:"10px" }} align="right">
                  <Button onClick={() => deletuser(row.id)} color='error' variant="contained">Delete</Button>
                  <Button variant='contained' type="primary" onClick={() => showLoading(row)}>
                    Edit
                  </Button>
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  )
}

export default App
