let danhSach = []
let idTang = 1

let oNhap = document.getElementById("nhapViec")
let nutThem = document.getElementById("nutThem")
let khuDanhSach = document.getElementById("noiDungDanhSach")

let soXong = document.getElementById("soXong")
let tongViec = document.getElementById("tongViec")
let trangThai = document.getElementById("hienTrangThai")

nutThem.onclick = themViec

oNhap.onkeypress = function (e) {
  if (e.key === "Enter") {
    themViec()
  }
}

function themViec() {

  let ten = oNhap.value.trim()

  if (ten === "") {
    alert("chưa nhập việc")
    return
  }

  let viec = {
    id: idTang,
    ten: ten,
    xong: false
  }

  idTang++
  danhSach.push(viec)

  oNhap.value = ""
  oNhap.focus()

  hienThi()
  capNhat()
}

function hienThi() {

  khuDanhSach.innerHTML = ""

  if (danhSach.length === 0) {
    khuDanhSach.innerHTML = "<p>chưa có việc</p>"
    return
  }

  for (let i = 0; i < danhSach.length; i++) {

    let v = danhSach[i]

    let div = document.createElement("div")
    div.className = "mot-viec"

    let check = document.createElement("input")
    check.type = "checkbox"
    check.checked = v.xong

    check.onclick = function () {
      doiTrangThai(v.id)
    }

    let span = document.createElement("span")
    span.className = "ten-viec"
    span.innerText = v.ten

    if (v.xong) {
      span.className = "ten-viec viec-xong"
    }

    let nutSua = document.createElement("button")
    nutSua.innerText = "Sửa"
    nutSua.className = "nut sua"

    nutSua.onclick = function () {
      suaViec(v.id)
    }

    let nutXoa = document.createElement("button")
    nutXoa.innerText = "Xóa"
    nutXoa.className = "nut xoa"

    nutXoa.onclick = function () {
      xoaViec(v.id)
    }

    div.appendChild(check)
    div.appendChild(span)
    div.appendChild(nutSua)
    div.appendChild(nutXoa)

    khuDanhSach.appendChild(div)

  }
}

function doiTrangThai(id) {

  for (let i = 0; i < danhSach.length; i++) {

    if (danhSach[i].id === id) {

      if (danhSach[i].xong) {
        danhSach[i].xong = false
      } else {
        danhSach[i].xong = true
      }

      break
    }

  }
  hienThi()
  capNhat()

}

function suaViec(id) {

  for (let i = 0; i < danhSach.length; i++) {

    if (danhSach[i].id === id) {

      let tenMoi = prompt("sửa việc", danhSach[i].ten)

      if (tenMoi === null) return

      tenMoi = tenMoi.trim()

      if (tenMoi === "") {
        alert("không được để trống")
        return
      }

      danhSach[i].ten = tenMoi

      break
    }

  }

  hienThi()

}

function xoaViec(id) {

  let xacNhan = confirm("xóa việc này?")

  if (xacNhan === false) return

  for (let i = 0; i < danhSach.length; i++) {

    if (danhSach[i].id === id) {

      danhSach.splice(i, 1)
      break

    }

  }

  hienThi()
  capNhat()

}

function capNhat() {

  let tong = danhSach.length
  let daXong = 0

  for (let i = 0; i < danhSach.length; i++) {

    if (danhSach[i].xong) {
      daXong++
    }

  }

  soXong.innerText = daXong
  tongViec.innerText = tong

  if (tong > 0 && tong === daXong) {

    trangThai.innerHTML = "<div class='trang-thai'>✔ xong hết rồi</div>"

  } else {

    trangThai.innerHTML = ""

  }

}

hienThi()
capNhat()