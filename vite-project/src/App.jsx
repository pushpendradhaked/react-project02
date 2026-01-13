import { useState } from "react";


function App() {
  const [open, setOpen] = useState(false);
  const [homeOpen, setHomeOpen] = useState(false);
   const [menuOpen, setMenuOpen] = useState(false);
   const [pageOpen, setPageOpen] = useState(false);
  const [menu4Open, setMenu4Open] = useState(false);
  const events = [
    {
      date: "15/09/2022",
      tag: "FOOD, FLAVOUR",
      title: "Flavour so good you'll try to eat with your eyes.",
      img: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg",
    },
    {
      date: "08/09/2022",
      tag: "HEALTHY FOOD",
      title: "Flavour so good you'll try to eat with your eyes.",
      img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
    },
    {
      date: "03/09/2022",
      tag: "RECIPIE",
      title: "Flavour so good you'll try to eat with your eyes.",
      img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
    },
  ];
  const specials = [
  {
    title: "Greek Salad",
    price: "$39.00",
    desc: "Avocados with crab meat, red onion, crab salad red bell pepper...",
    img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
  },
{
    title: "Tokusen Wagyu",
    price: "$45.00",
    desc: "Tomatoes, green bell pepper, sliced cucumber onion, olives...",
    img: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg",
  },
  {
    title: "Butternut Pumpkin",
    price: "$15.00",
    desc: "Avocados with crab meat, red onion, crab salad stuffed bell pepper...",
    img: "https://images.pexels.com/photos/6646366/pexels-photo-6646366.jpeg",
  },
  {
    title: "Opu Fish",
    price: "$12.00",
    desc: "Vegetables, cheeses, ground meats, tomato sauce, seasonings...",
    img: "https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg",
  },  
  {
    title: "Greek Salad",
    price: "$39.00",
    desc: "Avocados with crab meat, red onion, crab salad red bell pepper...",
    img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
  },
{
    title: "Tokusen Wagyu",
    price: "$45.00",
    desc: "Tomatoes, green bell pepper, sliced cucumber onion, olives...",
    img: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg",
  },
  {
    title: "Butternut Pumpkin",
    price: "$15.00",
    desc: "Avocados with crab meat, red onion, crab salad stuffed bell pepper...",
    img: "https://images.pexels.com/photos/6646366/pexels-photo-6646366.jpeg",
  },
  {
    title: "Opu Fish",
    price: "$12.00",
    desc: "Vegetables, cheeses, ground meats, tomato sauce, seasonings...",
    img: "https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg",
  },
];

const visibleItems = 4;
  const [index, setIndex] = useState(0);
  const total = specials.length;

  const handleNext = () => {
    setIndex((prev) =>
      prev >= total - visibleItems ? 0 : prev + 1
    );
  };

  const handlePrev = () => {
    setIndex((prev) =>
      prev <= 0 ? total - visibleItems : prev - 1
    );
  };

  
  const images = [
    "https://media.istockphoto.com/id/1795744550/photo/brunch-table.jpg?s=612x612&w=0&k=20&c=t5Lrc-NewjY3IpiUB3MoZenXfgkYBtEc_s1eoGf8j3w=",
    "https://thumbs.dreamstime.com/b/assorted-indian-recipes-food-various-spices-rice-wooden-table-92742528.jpg",
    "https://cdn.britannica.com/08/177308-050-94D9D6BE/Food-Pizza-Basil-Tomato.jpg",
    "https://static.vecteezy.com/system/resources/thumbnails/071/003/941/small/pizza-burger-fries-and-soda-fast-food-combo-on-wood-photo.jpg",
    "https://p7.hiclipart.com/preview/71/444/907/fast-food-restaurant-take-out-pizza-hamburger-burger-and-sandwich.jpg",
];
const strengths = [
  {
    title: "Hygienic Food",
    desc: "Lorem Ipsum is simply dummy printing and typesetting.",
    icon: "url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABQCAYAAADvCdDvAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ1IDc5LjE2MzQ5OSwgMjAxOC8wOC8xMy0xNjo0MDoyMiAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjBBRjI5OUY3NTg4NTExRUQ4MThBRTc4MkVBMjcyQjkwIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjBBRjI5OUY4NTg4NTExRUQ4MThBRTc4MkVBMjcyQjkwIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MEFGMjk5RjU1ODg1MTFFRDgxOEFFNzgyRUEyNzJCOTAiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MEFGMjk5RjY1ODg1MTFFRDgxOEFFNzgyRUEyNzJCOTAiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5ffSuhAAANzklEQVR42uxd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)",
  },
  {
    title: "Fresh Environment",
    desc: "Lorem Ipsum is simply dummy printing and typesetting.",
    icon: "url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABQCAYAAADvCdDvAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ1IDc5LjE2MzQ5OSwgMjAxOC8wOC8xMy0xNjo0MDoyMiAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjE5Q0Y2MTI4NTg4NTExRURCMjQyQzlGREE2NkQ3QzBCIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjE5Q0Y2MTI5NTg4NTExRURCMjQyQzlGREE2NkQ3QzBCIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MTlDRjYxMjY1ODg1MTFFREIyNDJDOUZEQTY2RDdDMEIiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MTlDRjYxMjc1ODg1MTFFREIyNDJDOUZEQTY2RDdDMEIiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz4iQWV6AAAIhUlEQVR42uxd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)",
  },
  {
    title: "Skilled Chefs",
    desc: "Lorem Ipsum is simply dummy printing and typesetting.",
    icon: "url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABQCAYAAADvCdDvAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ1IDc5LjE2MzQ5OSwgMjAxOC8wOC8xMy0xNjo0MDoyMiAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjJEMThCQ0MyNTg4NTExRURBNjYyQUU1MTg3NzdFNzA3IiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjJEMThCQ0MzNTg4NTExRURBNjYyQUU1MTg3NzdFNzA3Ij4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MkQxOEJDQzA1ODg1MTFFREE2NjJBRTUxODc3N0U3MDciIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MkQxOEJDQzE1ODg1MTFFREE2NjJBRTUxODc3N0U3MDciLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz67CoziAAAJPklEQVR42uxdC5RVUxjed5rIs8FKTElCQ+WVFNVYlVpe4xFSRCh6sNQqLbFKJLUilRJRYZHXKo+QJI+QhrxHUeih9FpF6SnRjP9b59vuntO9c+/MnHPunnvPt9a3zj7nznl++/X/e+9/IiUlJSoVWFs4XidPFHYTNheeJjxQ+JPwO+EM4dw4lzhSeJ0wX3iG8HDhamGRcJZwunBvjPP2E3YRXiQ8VVhX+Dvv95HwBeEfiZ6/Tst+vnyXSAoFyZLNFGH3BH/6tbCn8Bvj2BDh3RQvHlYJBwhfM451FT4kzC3jvO3C4cLRGSOIiFFLNh8LTzYOLxMuEe4UNmCJMdFOOE/4hvBS4/g6lgrk6nrCZi6hBlGEB4SDjePbKPYGYW3hKcJaxu+vCDulvSAiRnXZLBLm8dBnwpGsZkycJOwr7MP9nSwl+fpSwqHCacJ/XFVZL+H9xjEI2dYl0lThZuMYRLxBOMwQ5jkeS2tBJsrmNu6iOrkywSk3CZ92HfuZJWhrGee1En4izDKO7RK2Fn5bxnlHCwuF9blfIHw7KEGyAhYj1xBjVRJiAM8IR7iOtUggBrBAeInrWEECMYD1wjbG/oQgv1F2wM1HHyPduxznoRH/W3goe0J/JnnebDbsuWyf5iV5HjILuoH92J614X3TTpCzuV0jnFPOc4dX8J7jKnjeJAoCnBuUIFkBC3IEt0uU/VjNNkd3FFQ6ClKN271VQBD0doqD/k5BC6Lr/gZVQBB0fQ9menO6CvIVtw3ptrAZnY10YboKMsVIP2mxGDBe72N6k/CdtBREjKmlsnnd6HE9YKkgEOAgw6ovSdcSAtwi3MH0YLowTrBECFj3cOWcx/35NEwDQ6qci3CzLxTubxx+Uzlud3Q1ZxntjZ/oqByXf47wTLpVNL4XNo3XI/TLdZKdimwoL1MkosB5+DxzJXCpq+QGIQiqoxZx2rpeQVZVqayyNH5ljrxc+Kpy3Ogavwdo/CnaGyidjzGD9EyFGCkrIS68QTYWLk7RM6xQjrs/5chS9uAHI70xoHtu53anLR8h25LnqCO8wNhvqZyRPL+hPQbwsWEA60ujB5jRgmCs+0Fj/3YyKGCiw4e0jRaGVZYz1mED/g2rLAdmX/9O5QwQRQK4L3pXHWisqlT1rGwUxMTogO+33hAkbNRj4GLaBEGhjU0vb6Mgs1QGw5ZG/QhLnuOAsIQ4gGMRc3P7Gvuf+tywowHH3GAMlP3BtmtZKIgDzJVaZAiC2YivBHDfEynIOpcdlPFVFpBnpHMDumcOt/uHbUgI6wWJuOr3IFAS496hILZYyaEgpbHHSFcLuFOzJxRkX2Aymp4pGNSkB32f7aEg+wK2QBHTrQK432EqOlnvq1CQ2NAfBsvLjvL5Xh2MdGEoSGxMN9qQrj7f62ZusRxuVihIbLxv1Od+jhjWM0rIu2EbUjaGcXusis6v9Rovx7hfKEgcjFHRWSf3KicogJeAv+wcpl+1qUG3VRCgi5HG/Nr6Hl33KuWsHQR2GO1IKEgCYHHmEKYxCx0L/PMreU1MDZ1h7F+okl88mvGCAFgK/QjTGCv5hCKV1zOLtuhZ4RPGsWuUM96iQkHKh/4UQU/PwUrcX4QD+aHLQhPhWOFy5QS30cZngatRtwrZyn6MoOV+IfePUc7oHojpp4u5hWgIj4ElBI3itDujVIyoDKEg5Yee3onlZWuMnldjMh6K2Ytqynf9y/YXrSqC7DEEaUqjriHTl7GNidDq/o3d2eXsoUHMFTx/ayhIxYEJ2HlsC7TdgHBOGH9fqZw5uAib0YPVGAKTYRb7Bp5zo3LWnuSpqDu/B/8OVRwC2Gyx7aUjFkSU052L45SzrCyf2+Yq8bgISkQDVmManZNstFFyELPrR+VErcN2XdK5JQ0jyqGhxnIyLLDUofbiYRurH203IOBYe6ZRUnQMlYiKjqkACP+0i4LXY0mLJ/JeVnNfsEsMsZYGLUh2wCLUp+sCPaZ4K5aQQxbxQ3/GnPtTDCPuRdoTEBXueszR7Wj8jmhD7rXwuUY12Jol8Xj+Vo3tEngdj31OY3JSUB2CQEqICIEZgffTrnDn0I3MkUsoBERYncRle/NDaewW1jD2G1PMRGhMUZswfa7rOopVIuZtTazyJUTEwAtOY5WhAVcIFue/STuiIrkvz7VfI4aFnowgP6jSy+lqsVt9BUtyPVanj7JHd73ycXVXts9idKPbQgNrv4dI7nrL1ahXBDPZMKN9uFU5k97wYTHjsbqqeAioTWzk5/LaKAr3KGfItz3v0ZbvUnWqLPngCP/6lHHoPhFiWJxeVmWxlCXmcRUNIeglYOdMNdoo9O5Ol/f50esbZfkkRr5LjM6mGD4ix6frbmYVNpL7KIHz5T1rWi+IPCSqQTN839UixnQfRWivomFd/Z6BiNgspgf6tapQQhCWQgcyHipizPDhHui+3kKb4T1+HH3cb/SnjQK0kwzYyVpB5OEa0GUBFIkYwz3+GGezKoTrZLLwLOO3BUaV4jc6Gv61yTaXkIFGupdH10Q9jRkoRbRRutMfBSAmCsY8GtHQmxuQIFtUdD1JjmTEy6wTRB4KH+km3b2V0lHZBfhtaL+gNExQpUMCfkArHSXyDpWaKKcYj9EDZwNsLCEFhnE2rhLX6cGSMI8ujMO05sKHaVWjIYcDMWXzqSTD4d7TjarUOsPQjDs1pxLXmeiyuhHyAnG1XlAWzVIn0Mu6VpV2aFojiB7jXi+5pzKuheX0KcES7qaiE7BtxAqvv6OXVVZtbtdU8jradbDYcjGAjTYLout6r8IbHWKkMWSL8ZBBlgnieZwtLwWpzm2xDy9+F7u1oywTpNhmQYp9dF9AkJnKoiAxfr1rVZl18qUqPRqYtgjXqYeC/I8atMQxaphoFnoj2iJdfH4mGJ5vKeefjWWcINVpieP/RJ2f4G/h8sYSt5d8fqbu9Dh0SdVHSWUbgk4AZpJgUCmRIYkAx3Cxz/b5mVay+746EwUpiZOOBR1s2TZ4Pv7tR5WVrLGECWw6+KU5pVNHKE2F43B3eYzbOi37basKJeT0tYXjx7CPHikjZ6EN0f9SCIH4D2IGqc9j8KCOTXAdr3O6juzQLNG95R2LVdQJ6lmYW89mncgDYtZ53UztrkppidhWQjBeUTND9fCsev1PgAEAeBgp/t7JHaUAAAAASUVORK5CYII=)",
  },
  {
    title: "Event & Party",
    desc: "Lorem Ipsum is simply dummy printing and typesetting.",
    icon: "url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABQCAYAAADvCdDvAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ1IDc5LjE2MzQ5OSwgMjAxOC8wOC8xMy0xNjo0MDoyMiAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjNCOUY4REU1NTg4NTExRUQ5NEIxRkZFODg4RTkzRDNCIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjNCOUY4REU2NTg4NTExRUQ5NEIxRkZFODg4RTkzRDNCIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6M0I5RjhERTM1ODg1MTFFRDk0QjFGRkU4ODhFOTNEM0IiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6M0I5RjhERTQ1ODg1MTFFRDk0QjFGRkU4ODhFOTNEM0IiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz7cVVaLAAAQ0klEQVR42uxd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)",
  },
];

const [current, setCurrent] = useState(0);

const prevSlide = () => {
  setCurrent((prev) => (prev - 1 + images.length) % images.length);
};

const nextSlide = () => {
  setCurrent((prev) => (prev + 1) % images.length);
};

  return (
  <>
  <section className="bg-black">
  <section
  className="relative min-h-235 bg-cover bg-center transition-all duration-700"
  style={{ backgroundImage: `url(${images[current]})` }}
>

      {/* ===== Top Info Bar ===== */}

      <section className="  text-white text-sm border-b border-gray-800 absolute inset-0 bg-black/50">
      <section className="bg-black/60 fixed top-0 left-0 w-full z-20">
        <div className=" mx-auto flex items-center  px-8 py-3 gap-4">
          <div>📍   Rajasthan St, jaipur City, seetapura 64, IN</div>
          <div className="ml-10">🕒 Daily : 8.00 am to 10.00 pm</div>
          <div className="ml-auto">📞 91+ 6345255255</div>
          <div className="ml-10">✉️ booking@restaurant.com</div>
        </div>
     

      {/* ===== Main Navbar ===== */}
      <nav className="text-white relative z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-6">

          {/* Hamburger */}
          <div
            className="text-[35px] cursor-pointer  delay-700 duration-300 ease-in-out hover:text-[#e6c78c] transition"
            onClick={() => setOpen(true)}
          >
            ☰
          </div>

          {/* Logo */}
         <div className="flex items-center ml-40  gap-3">
  {/* Logo Image */}
  <img  src="logo.png" alt="Cooking Logo" className="w-14 h-14 object-contain" />
    <div className="leading-none">
    <h1 className="text-2xl font-extrabold text-amber-400 tracking-wide">
      Cooking
    </h1>
    <p className="text-xs text-gray-300 tracking-[0.3em]">
      S L O G A N
    </p>
  </div>
</div>

          {/* Button */}
          <button className="border delay-300 rounded-2xl border-[#e6c78c] px-10 py-4 text-sm tracking-widest text-[#e6c78c] hover:bg-[#e6c78c] hover:text-black transition">
            FIND A TABLE
          </button>
        </div>
      </nav>
      </section>
     <div className="relative z-10 flex min-h-screen flex-col items-center justify-center text-center px-6 mt-20 text-white">

    {/* Small Title */}
    <p className="mb-4 text-sm tracking-[6px] text-[#e6c78c]">
      DELIGHTFUL EXPERIENCE
    </p>

    {/* Decorative Line */}
    <div className="mb-4 flex items-center gap-2 text-[#e6c78c]">
      <span className="h-1px w-10 bg-[#e6c78c]"></span>
      <span><img className="w-80 h-30" src="logo03.png" alt="" /></span>
      <span className="h-1px w-10 bg-[#e6c78c]"></span>
    </div>

    {/* Main Heading */}
    <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-tight">
      Flavors Inspired by <br /> the Seasons
    </h1>

    {/* Subtitle */}
    <p className="mt-6 max-w-xl text-lg text-gray-200">
      Come with family & feel the joy of mouthwatering food
    </p>

    {/* Button */}
    <button className="mt-30 delay-300 border rounded-3xl border-[#e6c78c] px-10 py-4 text-sm tracking-widest text-[#e6c78c] hover:bg-[#e6c78c] hover:text-black transition">
      VIEW OUR MENU
    </button>

  </div>
  {/* Left Button */}
<button
  onClick={prevSlide}
  className="absolute left-6 top-1/2 -translate-y-1/2 z-20
  w-14 h-14 border border-[#e6c78c] rotate-45
  flex items-center justify-center  hover:bg-[#e0e0d4] hover:text-black transition delay-300 rounded-lg"
>
  <span className="-rotate-45 text-[#8e6004] text-2xl">‹</span>
</button>

{/* Right Button */}
<button
  onClick={nextSlide}
  className="absolute right-6 top-1/2 -translate-y-1/2 z-20
  w-14 h-14 border border-[#e6c78c] rotate-45
  flex items-center justify-center hover:bg-[#e9e9de] hover:text-black transition delay-300 rounded-lg"
>
  <span className="-rotate-45 text-[#a2560a] text-2xl ">›</span>
</button>


 <div className="relative w-24 h-24 flex items-center justify-center group cursor-pointer ml-auto mr-10 mb-100">

  {/* Rotating Background Diamond */}
 <div
    className="absolute inset-0 
               border border-[#e6c78c]
               rotate-45
               animate-[spin_5s_linear_infinite]"
  ></div>


  {/* Center Box */}
  <div className="relative bg-[#e6c78c] w-24 h-24 flex flex-col items-center justify-center text-black z-10">

    <img
      src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ1IDc5LjE2MzQ5OSwgMjAxOC8wOC8xMy0xNjo0MDoyMiAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjU2NUI0N0EyNTc1MTExRURBMzMzRDhEMzZCREVFNTgzIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjU2NUI0N0EzNTc1MTExRURBMzMzRDhEMzZCREVFNTgzIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6NTY1QjQ3QTA1NzUxMTFFREEzMzNEOEQzNkJERUU1ODMiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6NTY1QjQ3QTE1NzUxMTFFREEzMzNEOEQzNkJERUU1ODMiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5EmIn7AAAFI0lEQVR42tRaa2hURxSebHY18ZXWGtNG1wdU0VJBDbSlBauiP/ylglgVUbRWaMFSabGtiJY+oL8qqOSPLSriA0RFUcEX1B9GiK2CGkqttlFbNVYFY+Oa167nuN/ocZg7d5N7J40DX+7s3HvPzJlz5rxulPLfZhNOE476IJ70QLOa0EKoI7xPeBPjD30wUBQzvQSh3Rj7kdCPMIXwkurmjRloJWwmzCIcIeQAlspbzwMDvNgfxFgV4TvCXdwreR4Y2GC59wXuvejjEPcVom6KQC+Hay/LPb3wpohrZtrF6N/nP6fE4jOEdREnuEBos4zz2bgUkfY3WLRe769KdFZjkrsRJxkBmvcIcwlzCDcxNjYi7d9AZ43Y+Md/PsQDNZg4anubcE3sVANhYgx0LxKuoL+QaeszUIFraUwOhzciTbhMyEIqcbRmQh/0X/blibXpHE2oBAPzCX8RTsbgeIt8hxLcthNGit9bCf8SBkakO1xYuJy22z7aIByySoADufIY6HJstVhuvi8JJKCvN/A7ExPdo8IHJHxJoArGQFqz+7hOiEj7DKFe+JXYGeBo8xfC74SPxfgKjJ8gDIlohTKmqONsu3EdR7gqxq8T3kD/YEQGmn0x0IPwLmFLgM7nEJW+Tugf52GLq2nV2Od4RvuBV7sjA5ewy67FaT9Q+3/nxJyULMCCssIqFCFiTFrSVWZumcgNtFflTbxD2EZo7GwM/xX6ZxF4hanKLRGoSTwIGM8ZIXvQu6NC5j4Pg8DtcxnMdaTtgVcdj4hTxifZENW03c8iMDsHR5X2rUJViHXOxnh+bqN68UFXHeLm7lLi6SwDPTwwkOxKBrpVGUSJLKxdVBa6mvFCaMr1PZQv6WJTcYG6mPXAQCE05fqeFMgaC7DdJr71wMDXnVhHIx+cFOLsWjgxFtMrDlX6SOWLtXG3vrhWO6xUAyRVCXM+RnvieR303Hs8MLCzwPOn2wzpiasRCg+ERDgVHCrSN71wrX/1Hhi4hutxYy59eK+g/FOEcGKmtr2bVb52v9Ry4lu70JG1iKKYzUeYfqIBUntmhxchc3KVwfneTx4Y2OJQoRTuTcVmP1lfwsJpCv2eDnPnKpHze6+F5L4lOIBDLYl/EE3NSEp67oThxlPi4SAJ1EH/OPxdjoWWQXIH4WDqoLNcSl8Fq8HPvKPyX20yiD7rkezzh8DeQo1sDOsQRocxpebO52AiJ6NfEUCMde9nwrEA27yWsBf9c7i2Gs9w5Pke4Utj/GLAnANwny3PdPTLO8sA31sCSXF/vcqXuxeInVqpnn7s0+X2qzDXxQa9NjixXYT/OspAMsBdq5DMbLDInlZYqhAVQj3/wPUI8gjZKjHfDpX/HDvLkS/otbW5QtgXkJ9y2+goCd4SFmMEVMWUktnKHBuSFhu3zkKrVIQ9vWwMsLgPqPwX9d4YW+KY8F5IFGlLzh+EJDHaCi1zzJsJYiAH3WIT+YlQk5uW6JQP5DAk2Hph/YVJZFojRYVO7vJYkUP/bUg4LSyhKYFyRAcDTOkmxS7yA5+q/HcoBVVqLyB2Z/Huh4k02xnRn2Tk0ZexaSZN2wfCO0JiVgaKEQfxyxeEzgZ9bvpH5Qu4Ck6NF7+J8D0W0gJJaXVswhwlkPJilEV0oetP5f43hDLxXM51iD+DOQzLkFhS04znRsPNFxLNjjHOwAaE8GHZ2lrBQMI8TIeEQzltejrRtqpnv9OmEVRlO5iMHMM5OyzG9jk88UnxXI1e3yMBBgDhAYAXRcV0XQAAAABJRU5ErkJggg=="
      alt="book table"
      className="w-10 mb-2"
    />

    <p className="text-xs tracking-widest font-semibold">BOOK A</p>
    <p className="text-sm tracking-widest font-bold">TABLE</p>

  </div>
</div>

 </section>
 <section>
      {/* ===== Overlay ===== */}
      {open && (
        <div
          className="fixed inset-0 bg-black/70 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* ===== Side Menu ===== */}
        <div
        className={`fixed top-0 left-0 z-50 h-screen w-[340px] text-white
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        overflow-y-auto touch-pan-y overscroll-contain`}
      >
        {/* Close Button */}
        <button
          className="absolute top-6 right-6 text-2xl"
          onClick={() => setOpen(false)}
        >
          ✕
        </button>

        {/* Logo */}
        <div className="flex items-center mt-15 ml-15 gap-3">
  {/* Logo Image */}
  <img  src="logo.png" alt="Cooking Logo" className="w-14 h-14 object-contain" />
    <div className="leading-none">
    <h1 className="text-2xl font-extrabold text-amber-400 tracking-wide">
      Cooking
    </h1>
    <p className="text-xs text-gray-300 tracking-[0.3em]">
      S L O G A N
    </p>
  </div>
</div>

        {/* Menu Items */}
        <ul className="mt-30 space-y-6 px-8 text-sm tracking-widest">
          <li
        onClick={() => setHomeOpen(!homeOpen)}
        className="flex justify-between items-center border-b border-gray-700 pb-4 cursor-pointer shadow hover:shadow-[50px_0_50px_-10px_rgba(230,199,140,0.5)]"
      >
        HOME
        <span
          className={`transition-transform duration-300 ${
            homeOpen ? "rotate-180" : ""
          }`}
        >
          ⌄
        </span>
      </li>
      {homeOpen && (
        <ul className=" space-y-4 text-sm tracking-widest text-gray-300 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
          <li className="border-b border-gray-800 pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
            HOME 1 LEFT HEADER
          </li>
          <li className="border-b border-gray-800 pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
            HOME 1 CENTER HEADER
          </li>
          <li className="border-b border-gray-800 pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
            HOME 3 VIDEO HERO
          </li>
        </ul>
      )}
      
          <li
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex justify-between items-center border-b border-gray-700 pb-4 cursor-pointer shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]"
      >
        MENUS
        <span
          className={`transition-transform duration-300 ${
            menuOpen ? "rotate-180" : ""
          }`}
        >
          ⌄
        </span>
      </li>
      {/* MENU DROPDOWN */}
      {menuOpen && (
        <ul className="space-y-4 pt-4 text-sm tracking-widest shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">

          <li className="border-b border-gray-800 pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
            MENU LIST 1
          </li>

          <li className="border-b border-gray-800 pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
            MENU LIST 2
          </li>

          <li className="flex items-center gap-2 border-b border-gray-800 pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
             MENU LIST 3
          </li>

          <li className="border-b border-gray-800 pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
            MENU LIST 4
          </li>

        </ul>
      )}

          <li className="border-b border-gray-700 pb-4 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">ABOUT US</li>
          <li className="border-b border-gray-700 pb-4 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">OUR CHEFS</li>
             <li
        onClick={() => setPageOpen(!pageOpen)}
        className="flex justify-between items-center border-b border-gray-700 pb-4 cursor-pointer shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]"
      >
        PAGES
        <span
          className={`transition-transform duration-300 ${
            pageOpen ? "rotate-180" : ""
          }`}
        >
          ⌄
        </span>
      </li>
       {/* PAGES DROPDOWN */}
      {pageOpen && (
        <ul className="pt-4 space-y-4 text-sm tracking-widest shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">

          <li className="border-b border-gray-800 pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
            DROPDOWN MENU 1
          </li>

          <li className="border-b border-gray-800 pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
            DROPDOWN MENU 2
          </li>

          <li className="border-b border-gray-800 pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
            DROPDOWN MENU 3
          </li>

      <li
        onClick={() => setMenu4Open(!menu4Open)}
        className="flex justify-between items-center border-b border-gray-700 pb-4 cursor-pointer shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]"
      >
        DROPDOWN MENU 4
        <span
          className={`transition-transform duration-300 ${
            menu4Open ? "rotate-180" : ""
          }`}
        >
          ⌄
        </span>
      </li>
   {menu4Open && (
        <ul className="space-y-4 pt-4 text-sm tracking-widest shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">

          <li className="border-b border-gray-800  pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
            MENU LIST 1
          </li>

          <li className="border-b border-gray-800 pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
            MENU LIST 2
          </li>

          <li className="flex items-center gap-2 border-b border-gray-800 pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
             MENU LIST 3
          </li>

          <li className="border-b border-gray-800 pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
            MENU LIST 4
          </li>

        </ul>
      )}

          <li className="border-b border-gray-800 pb-3 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
            DROPDOWN LOREM 5
          </li>

        </ul>
      )}
          <li className="border-b border-gray-700 pb-4 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">CONTACT</li>
        </ul>

      <section className="bg-black text-white mt-50 px-8 shadow hover:shadow-[50px_0_50px_-10px_rgba(330,99,40,0.5)]">
        <div className="text-center space-y-6">

          {/* Title */}
          <h1 className="text-5xl font-serif tracking-wide ">
            Visit Us
          </h1>

          {/* Address */}
          <p className="text-gray-300 text-lg leading-relaxed">
            Restaurant St, Delicious City,<br />
            London 9578, UK
          </p>

          {/* Time */}
          <p className="text-gray-300 text-lg">
            Open: 9.30 am – 2.30pm
          </p>

          {/* Email */}
          <p className="text-gray-300 text-lg">
            booking@domainame.com
          </p>

          {/* Diamond icon */}
          <div className="flex justify-center pt-4">
            <span className="text-[#e6c78c] text-xl">◇</span>
          </div>

        </div>
      </section>
      </div>
    </section> 
  </section> 

<section className="bg-black text-white py-24">

  {/* ===== HEADING ===== */}
  <header className="text-center max-w-3xl mx-auto mb-24">
    <span className="text-amber-300 text-xs tracking-widest uppercase block mb-4">
      Flavors for Royalty
    </span>

 <img className="w-70 h-25 ml-auto mr-auto" src="logo03.png" alt="" />

    <h1 className="text-4xl md:text-5xl font-serif mb-6">
      We Offer Top Notch
    </h1>

    <p className="text-gray-300 leading-relaxed">
      Lorem Ipsum is simply dummy text of the printing and typesetting industry
      lorem Ipsum has been the industry’s standard dummy text ever.
    </p>
  </header>

  {/* ===== CARDS ===== */}
  <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20 px-6">

    {/* Breakfast */}
    <article className="text-center">
      <img
        src="https://i.pinimg.com/474x/f0/ce/c6/f0cec64684ccd0eb51dbc7f3b20ffb00.jpg"
        alt="Breakfast"
        className="mx-auto shadow-lg w-65 h-90"
      />

      <h2 className="text-2xl font-serif mt-6 mb-3">
        Breakfast
      </h2>

      <button className="text-amber-300 tracking-widest text-sm hover:text-amber-400 transition">
        VIEW MENU
      </button>
    </article>

    {/* Appetizers (center & lower) */}
    <article className="text-center mt-20">
      <img
        src="https://images.unsplash.com/photo-1535473895227-bdecb20fb157?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGZvb2QlMjBhbmQlMjBkcmlua3xlbnwwfHwwfHx8MA%3D%3D"
        alt="Appetizers"
        className="mx-auto shadow-lg w-65 h-90"
      />

      <h2 className="text-2xl font-serif mt-6 mb-3">
        Appetizers
      </h2>

      <button className="text-amber-300 tracking-widest text-sm hover:text-amber-400 transition">
        VIEW MENU
      </button>
    </article>

    {/* Drinks */}
    <article className="text-center">
      <img
        src="https://images.unsplash.com/photo-1600271886742-f049cd451bba?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b3JhbmdlJTIwanVpY2V8ZW58MHx8MHx8fDA%3D"
        alt="Drinks"
        className="mx-auto shadow-lg w-65 h-90"
      />

      <h2 className="text-2xl font-serif mt-6 mb-3">
        Drinks
      </h2>

      <button className="text-amber-300 tracking-widest text-sm hover:text-amber-400 transition">
        VIEW MENU
      </button>
    </article>

  </section>

</section>


    <section className="bg-[#111] text-white w-full py-24 px-6 md:px-20">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

    {/* ===== LEFT CONTENT ===== */}
    <div className="space-y-6">
      <span className="text-amber-400 tracking-[3px] ml-50 text-center">
        Our Story
        <img className="w-70 h-25 ml-25" src="logo03.png" alt="" />
      </span>

      <h1 className="text-4xl md:text-5xl font-serif leading-tight text-center mr-30 mt-25 ">
        Every Flavor <br /> Tells a Story
      </h1>

      <p className=" max-w-md leading-relaxed text-center">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        Lorem Ipsum has been the industry’s standard dummy text ever since the
        when an unknown printer took a galley.
      </p>
       <div className="text-center mt-10 gap-y-20 mr-30">
      <p className="text-amber-400 font-semibold">
        Book Through Call <br />
        <span className="text-white text-[30px]">+80 (400) 123 4567</span>
      </p>

      <button className="border border-amber-400 px-10 py-5 text-sm tracking-widest text-amber-400 hover:bg-amber-400 hover:text-black transition">
        READ MORE
      </button>
      </div>
    </div>

    {/* ===== RIGHT IMAGES ===== */}
    <div className="relative flex gap-6">

      {/* Big Image */}
      <img
        src="https://react.mediacity.co.in/delici/static/media/image-1.661483ecb5620eb91605.jpg"
        alt=""
        className="w-[580px] h-[580px] object-cover"
      />

      {/* Small Image */}
      <img
        src="https://react.mediacity.co.in/delici/static/media/image-2.1561d09bd2af250694ab.jpg"
        alt=""
        className="absolute bottom-0 -left-20 w-[260px] h-[320px] object-cover border-[6px] border-[#111]"
      />

      {/* Badge */}
      <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full border border-amber-400 flex items-center justify-center text-center text-xs tracking-widest text-amber-400">
        SINCE <br /> <span className="text-lg">1950</span>
      </div>

    </div>

  </div>
</section>


 <section className="bg-black text-white h-238">
  <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">

    {/* Left Image */}
    <div>
      <img
        src="https://react.mediacity.co.in/delici/static/media/image-1.1ff31b0de9d1fa7568ce.jpg"
        alt="Special Dish"
        className="w-full h-full object-cover"
      />
    </div>

    {/* Right Content */}
    <div className="flex items-center">
      <div className="max-w-lg px-8 md:px-16 space-y-6">
<section className=" flex">
        {/* Floating Icon */}
        <div >
        <img
          className="w-30  mt-23 h-10 animate-bounce"
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAApCAYAAAAmukmKAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ1IDc5LjE2MzQ5OSwgMjAxOC8wOC8xMy0xNjo0MDoyMiAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjM1MDdBN0UxNTc2NDExRURBM0RGQkE2NDgzMzc3NEUwIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjM1MDdBN0UyNTc2NDExRURBM0RGQkE2NDgzMzc3NEUwIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MzUwN0E3REY1NzY0MTFFREEzREZCQTY0ODMzNzc0RTAiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MzUwN0E3RTA1NzY0MTFFREEzREZCQTY0ODMzNzc0RTAiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5vwxULAAABrUlEQVR42mJ8cnTCfwY6AiYGOgNGPl6eYe7DYR+HoxaOUAvnrDrEsGrbafpY+OnLd6CFhxlWb6eThSCfgSy9evsZWb5kIsd3MECOL1kIKXj8/B3DkxfvwfTOw1fAlsIAyJcNkzYyaKlIMchKCjHISAiCabIsBBneN28X2CJCQYwMQBYWJbkxuNvqkBakIA2hniYkBxlIDy7LCMZhSpgd2LXEApBakB6KEg2xlhJjGdGpNMzLlIGPhxOnPCjeiLGMaAsfP3+PkjqxpWRCiYskC6/eforCB/kW3cfHz9+lTj4EAVA+RE69oPj69OUHMNvshFuELwRIthAUXJaGyuB4AtEwMLc9EWwhqDBHdhTFbRpQiaKtKkWxGqLjkBiDiFEzWuOPWjhqIdUsvAbEnlB8jZYWvgHibCDWB+IdUKwPFXtDTQt/AXEvEKsC8TQg/oMk9wcqpgpV84tSC9eDSi0gLgHiD3jUfYCq0YbqIdlCUNw4AXEQEN8hIdjvQPU4AvF5YixEjqf9FCTGA0Bsii1+mZDioh9HPJEL/mKLXyak1FZEIJ7IBbD4NQTZBRBgAPuLrAfbsoDQAAAAAElFTkSuQmCC"
          alt=""
        />      
        </div>
     <div className=" space-y-6 ml-20 mt-20">
        {/* Label */}
        <div className="flex flex-col items-start">
          <span className="text-yellow-600 ml-5 text-sm tracking-widest uppercase">
            Special Dish
          </span>
          <img
            className="w-40 mt-2"
            src="logo03.png"
            alt=""
          />
        </div>

        {/* Title */}
        <h2 className="text-4xl font-serif">
          Lobster Tortellini
        </h2>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry’s standard dummy
          text ever since an unknown printer took a galley of type.
        </p>

        {/* Price */}
        <div className="flex items-center gap-4">
          <span className="line-through text-gray-500">$40.00</span>
          <span className="text-yellow-600 text-xl font-semibold">$20.00</span>
        </div>

        {/* Button */}
        <button className="border border-yellow-600 text-yellow-600 px-6 py-2 text-sm tracking-widest hover:bg-yellow-600 hover:text-black transition">
          VIEW ALL MENU
        </button>
        </div>
</section>
      </div>
    </div>

  </div>
  <section className="flex justify-end pr-16">
  <img
    src="https://react.mediacity.co.in/delici/static/media/image-3.231c7c2566e54a4f4df4.png"
    alt=""
  />
</section>
  
</section>


<section className="bg-gray-900 text-white py-24">
    {/* ===== HEADER ===== */}
      <header className="text-center mb-16">
        <span className="text-amber-300 text-xs tracking-widest uppercase block mb-3">
          Special Selection
        </span>

        <img
          src="logo03.png"
          alt=""
          className="mx-auto mb-6 w-40 overflow-hidden"
        />

        <h2 className="text-4xl md:text-5xl font-serif">
          Delicious Menu
        </h2>
      </header>

      {/* ===== TABS ===== */}
      <nav className="flex justify-center gap-8 text-sm tracking-widest uppercase mb-16">
        <button className="text-gray-400 hover:text-white">Morning</button>
        <button className="text-gray-400 hover:text-white">Weekday Lunch</button>
        <button className="text-gray-400 hover:text-white">Dinner</button>
        <button className="text-gray-400 hover:text-white ">
          Wines
        </button>
      </nav>

      {/* ===== MENU GRID ===== */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 px-6">

        {/* LEFT COLUMN */}
        <div className="space-y-12">

          {/* Item */}
          <article className="flex gap-6">
            <img
              src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg"
              className="w-20 h-20 rounded-full object-cover"
              alt=""
            />
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-lg">Greek Salad</h3>
                <span className="text-amber-300">$25.50</span>
              </div>
              <p className="text-gray-400 text-sm mt-2">
                Tomatoes, green bell pepper, sliced cucumber onion,
                olives, and feta cheese.
              </p>
            </div>
          </article>

          <article className="flex gap-6">
            <img
              src="https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg"
              className="w-20 h-20 rounded-full object-cover"
              alt=""
            />
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-lg">
                  Lasagne
                  <span className="text-xs text-amber-300 ml-2">SEASONAL</span>
                </h3>
                <span className="text-amber-300">$40.00</span>
              </div>
              <p className="text-gray-400 text-sm mt-2">
                Vegetables, cheeses, ground meats, tomato sauce,
                seasonings and spices.
              </p>
            </div>
          </article>

          <article className="flex gap-6">
            <img
              src="https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg"
              className="w-20 h-20 rounded-full object-cover"
              alt=""
            />
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-lg">Butternut Pumpkin</h3>
                <span className="text-amber-300">$10.00</span>
              </div>
              <p className="text-gray-400 text-sm mt-2">
                Lorem Ipsum is simply dummy text of the printing industry.
              </p>
            </div>
          </article>

        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-12">

          <article className="flex gap-6">
            <img
              src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg"
              className="w-20 h-20 rounded-full object-cover"
              alt=""
            />
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-lg">
                  Tokusen Wagyu
                  <span className="text-xs bg-amber-300 text-black px-2 ml-2">
                    NEW
                  </span>
                </h3>
                <span className="text-amber-300">$39.00</span>
              </div>
              <p className="text-gray-400 text-sm mt-2">
                Vegetables, cheeses, ground meats, tomato sauce,
                seasonings and spices.
              </p>
            </div>
          </article>

          <article className="flex gap-6">
            <img
              src="https://images.pexels.com/photos/1435907/pexels-photo-1435907.jpeg"
              className="w-20 h-20 rounded-full object-cover"
              alt=""
            />
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-lg">Olivas Rellenas</h3>
                <span className="text-amber-300">$25.00</span>
              </div>
              <p className="text-gray-400 text-sm mt-2">
                Avocados with crab meat, red onion, crab salad stuffed
                red bell pepper and green bell pepper.
              </p>
            </div>
          </article>

          <article className="flex gap-6">
            <img
              src="https://images.pexels.com/photos/3297363/pexels-photo-3297363.jpeg"
              className="w-20 h-20 rounded-full object-cover"
              alt=""
            />
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-lg">Opu Fish</h3>
                <span className="text-amber-300">$49.00</span>
              </div>
              <p className="text-gray-400 text-sm mt-2">
                Vegetables, cheeses, ground meats, tomato sauce,
                seasonings and spices.
              </p>
            </div>
          </article>

        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="text-center mt-20">
        <p className="text-gray-400 mb-8">
          During winter daily from <span className="text-white">7:00 pm</span> to{" "}
          <span className="text-white">9:00 pm</span>
        </p>

        <button className="border border-amber-300 text-amber-300 px-8 py-3 tracking-widest hover:bg-amber-300 hover:text-black transition">
          VIEW ALL MENU
        </button>
      </footer>

</section> 

 <section className="relative bg-[#0b0b0b] text-white py-24 overflow-hidden">
  {/* Side borders */}
  <div className="absolute left-2 top-10 bottom-10 border-l border-yellow-500/40">
  <img className="w-full h-full" src="	https://react.mediacity.co.in/delici/static/media/pattern-9.f48b0172fd5efab9684e.svg" alt="" /></div>
  <div className="absolute right-2 top-10 bottom-10 border-r border-yellow-500/40">
   <img className="w-full h-full" src="	https://react.mediacity.co.in/delici/static/media/pattern-9.f48b0172fd5efab9684e.svg" alt="" />  </div>

  <div className="max-w-7xl mx-auto px-6 text-center">
    <p className="text-xs tracking-[0.3em] text-yellow-500 mb-4">
      SPECIAL OFFER
    </p>
    <img className="w-70 h-25 ml-auto mr-auto" src="logo03.png" alt="" />

    <h2 className="text-4xl md:text-5xl font-serif mb-16">
      Best Specialties
    </h2>

    {/* SLIDER */}
    <div className="overflow-hidden ">
      <div
        className="flex gap-10 transition-transform duration-500 ease-in-out"
        style={{
          transform: `translateX(-${index * (100 / visibleItems)}%)`,
        }}
      >
        {specials.map((item, i) => (
          <div
            key={i}
            className="min-w-[calc(100%/4.5)] group text-center"
          >
            <div className="overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                className="h-64 w-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            <h3 className="mt-6 text-lg font-semibold">
              {item.title}
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              {item.desc}
            </p>

            <p className="text-yellow-500 mt-4 font-medium">
              {item.price}
            </p>
          </div>
        ))}
      </div>
    </div>

    {/* Button */}
    <div className="mt-20">
      <button className="border border-yellow-500 px-10 py-3 text-sm tracking-widest hover:bg-yellow-500 hover:text-black transition">
        VIEW ALL MENU
      </button>
    </div>
  </div>

  {/* LEFT */}
  <button
    onClick={handlePrev}
    className="absolute left-10 top-1/2 -translate-y-1/2 border border-yellow-500 p-3 hover:bg-yellow-500 hover:text-black transition"
  >
    ❮
  </button>

  {/* RIGHT */}
  <button
    onClick={handleNext}
    className="absolute right-10 top-1/2 -translate-y-1/2 border border-yellow-500 p-3 hover:bg-yellow-500 hover:text-black transition"
  >
    ❯
  </button>
</section>

 <section
      className="relative w-full bg-black text-white py-32 bg-cover h-200 bg-center"
      style={{
        backgroundImage:
          "url(https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg)",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative max-w-7xl mr-auto ml-auto px-6">
        {/* Quote */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <p className="text-3xl md:text-4xl font-serif leading-relaxed">
            “I wanted to thank you for inviting me down for that amazing
            dinner the other night. The food was extraordinary.”
          </p>
  <section className=" h-100 w-250 py-28 ml-auto mr-auto">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">

          {/* LEFT : ONLINE RESERVATION */}
          <div className="lg:col-span-2 bg-gradient-to-b from-[#111] to-[#0b0b0b] p-12">
            <h2 className="text-4xl font-serif mb-2">
              Online Reservation
            </h2>

            <p className="text-sm text-gray-400 mb-10">
              Booking request{" "}
              <span className="text-yellow-500">
                +88-123-123456
              </span>{" "}
              or fill out the order form
            </p>

            {/* FORM */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Your Name"
                className="bg-[#0b0b0b] border border-gray-700 px-2 py-1 outline-none focus:border-yellow-500"
              />

              <input
                type="text"
                placeholder="Phone Number"
                className="bg-[#0b0b0b] border border-gray-700 px-4 py-3 outline-none focus:border-yellow-500"
              />

              <select className="bg-[#0b0b0b] border border-gray-700 px-4 py-3">
                <option>1 Person</option>
                <option>2 Person</option>
                <option>4 Person</option>
              </select>

              <input
                type="date"
                className="bg-[#0b0b0b] border border-gray-700 px-4 py-3"
              />

              <input
                type="time"
                className="bg-[#0b0b0b] border border-gray-700 px-4 py-3"
                defaultValue="08:00"
              />
            </div>

            <textarea
              placeholder="Message"
              className="w-full mt-2 h-20 bg-[#0b0b0b] border border-yellow-500/40 px-4 py-3 outline-none"
            ></textarea>

            <button className="w-full mt-8 bg-[#e7c98e] text-black py-4 tracking-[0.3em] text-sm hover:bg-yellow-400 transition">
              BOOK A TABLE
            </button>
          </div>

          {/* RIGHT : CONTACT US */}
          <div className="bg-[#111] bg-[radial-gradient(circle_at_top,_#222,_#0b0b0b)] p-12 border-l border-gray-800">
            <h2 className="text-4xl font-serif text-center mb-10">
              Contact Us
            </h2>

            <div className="space-y-10 text-center text-sm">
              <div>
                <p className="text-gray-400">Booking Request</p>
                <p className="text-yellow-500 text-lg">
                  +88-123-123456
                </p>
              </div>

              <div>
                <p className="text-gray-400 mb-1">Location</p>
                <p>Restaurant St, Delicious City</p>
                <p>London 9578, UK</p>
              </div>

              <div>
                <p className="text-gray-400 mb-1">Lunch Time</p>
                <p>Monday to Sunday</p>
                <p>11.00 am – 2.30pm</p>
              </div>

              <div>
                <p className="text-gray-400 mb-1">Dinner Time</p>
                <p>Monday to Sunday</p>
                <p>05.00 pm – 10.00pm</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  </div>
  </div>

    <section className="bg-[#0b0b0b] text-white py-28">
      <div className="max-w-7xl mx-auto px-6 text-center mt-35">

        {/* Heading */}
        <p className="text-xs tracking-[0.3em] text-yellow-500 mb-4">
          WHY CHOOSE US
        </p>
       <img className="w-70 h-25 ml-auto mr-auto" src="logo03.png" alt="" />
        <h2 className="text-4xl md:text-5xl font-serif mb-20">
          Our Strength
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {strengths.map((item, i) => (
            <div
              key={i}
              className="bg-[#111] p-10 text-center 
                         hover:bg-[#141414] transition
                         hover:-translate-y-2 duration-300"
            >
              {/* ICON */}
              <div
                className="w-20 h-20 mx-auto mb-6
                           bg-no-repeat bg-center bg-contain"
                style={{ backgroundImage: item.icon }}
              />

              <h3 className="text-lg font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-sm text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>

<section className="bg-black py-20">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

    {/* ================= LEFT : SPECIAL DISHES ================= */}
    <div className="bg-black">
      <div className="py-16 px-6 text-center">
        <p className="text-yellow-400 text-xs tracking-widest mb-3">
          BEST MENU
        </p>

        <h2 className="text-3xl font-serif text-white mb-4">
          Special Dishes
        </h2>

        <p className="text-gray-400 text-sm mb-6">
          Lorem Ipsum is simply dummy printing.
        </p>

        <button className="text-yellow-400 text-xs tracking-widest hover:underline">
          VIEW MENU
        </button>
      </div>

      <div
        className="h-[260px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://react.mediacity.co.in/delici/static/media/featured-1.a988d10de26c41476f26.jpg)",
        }}
      />
    </div>

    {/* ================= CENTER : UPCOMING EVENTS ================= */}
    <div
      className="relative h-[520px] bg-cover bg-center"
      style={{
        backgroundImage:
          "url(https://react.mediacity.co.in/delici/static/media/featured-2.c5352547bb6b76b344a7.jpg)",
      }}
    >
      <div className="absolute inset-0 bg-black/50 flex flex-col justify-end items-center text-center pb-10 px-6">
        <p className="text-yellow-400 text-xs tracking-widest mb-2">
          LATEST
        </p>

        <h2 className="text-3xl font-serif text-white mb-3">
          Upcoming Events
        </h2>

        <p className="text-gray-300 text-sm mb-6">
          Simply dummy printing and setting.
        </p>

        <button className="text-yellow-400 text-xs tracking-widest hover:underline">
          JOIN EVENT
        </button>
      </div>
    </div>

    {/* ================= RIGHT : CHEF CHOICE ================= */}
    <div className="bg-black">
      <div className="py-16 px-6 text-center">
        <p className="text-yellow-400 text-xs tracking-widest mb-3">
          SELECTED
        </p>

        <h2 className="text-3xl font-serif text-white mb-4">
          Chef Choice
        </h2>

        <p className="text-gray-400 text-sm mb-6">
          Dummy printing lorem ipsum simply.
        </p>

        <button className="text-yellow-400 text-xs tracking-widest hover:underline">
          VIEW MENU
        </button>
      </div>

      <div
        className="h-[260px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url(	https://react.mediacity.co.in/delici/static/media/featured-3.a51885daf98f74dd832f.jpg)",
        }}
      />
    </div>

  </div>
</section>
 <section className="bg-[#0b0b0b] text-white py-24 h-100px-6">
      <div className="max-w-7xl mx-auto">

        {/* ===== Heading ===== */}
        <div className="text-center mb-16">
          <p className="text-yellow-400 text-xs tracking-widest mb-4">
            EXPERIENCED TEAM
          </p>
          <img className="w-70 h-25 ml-auto mr-auto" src="logo03.png" alt="" />
          <h2 className="text-4xl md:text-5xl font-serif">
            Meet Our Chef
          </h2>
        </div>

        {/* ===== Chef Cards ===== */}
        <div className="grid grid-cols-1 md:grid-cols-3  w-250  ml-auto mr-auto h-130 gap-10">

          {/* Chef 1 */}
          <div className="text-center">
            <div
              className="h-[360px] bg-cover bg-center mb-6"
              style={{
                backgroundImage:
                  "url(https://react.mediacity.co.in/delici/static/media/team-1.13ef80b1974630746485.jpg)",
              }}
            />
            <h3 className="text-xl font-serif mb-1">
              Willium Joe
            </h3>
            <p className="text-yellow-400 text-xs tracking-widest mb-4">
              MASTER CHEF
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Lorem ipsum is simply dummy printing and typeset industry
              lorem ipsum has been the industry.
            </p>
          </div>

          {/* Chef 2 */}
          <div className="text-center">
            <div
              className="h-[360px] bg-cover bg-center mb-6"
              style={{
                backgroundImage:
                  "url(https://react.mediacity.co.in/delici/static/media/team-2.b5cdd3ec598386d90dc6.jpg)",
              }}
            />
            <h3 className="text-xl font-serif mb-1">
              Steave Den
            </h3>
            <p className="text-yellow-400 text-xs tracking-widest mb-4">
              MASTER CHEF
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Lorem ipsum is simply dummy printing and typeset industry
              lorem ipsum has been the industry.
            </p>
          </div>

          {/* Chef 3 */}
          <div className="text-center">
            <div
              className="h-[360px] bg-cover bg-center mb-6"
              style={{
                backgroundImage:
                  "url(https://react.mediacity.co.in/delici/static/media/team-3.b9d6f81ac39cd9ccb9de.jpg)",
              }}
            />
            <h3 className="text-xl font-serif mb-1">
              Lily Sopy
            </h3>
            <p className="text-yellow-400 text-xs tracking-widest mb-4">
              MASTER CHEF
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Lorem ipsum is simply dummy printing and typeset industry
              lorem ipsum has been the industry.
            </p>
          </div>

        </div>
      </div>
</section>
    
<section
      className="relative min-h-150 bg-cover bg-center flex items-center justify-center text-white"
      style={{
        backgroundImage:
          "url('	https://react.mediacity.co.in/delici/static/media/image-3.e321bbcd23fb672a86e4.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <p className="text-amber-400 tracking-[0.3em] text-xs mb-4">
          AMAZING EXPERIENCE
        </p>
       <img className="w-70 h-25 ml-auto mr-auto" src="logo03.png" alt="" />
          
        <h1 className="text-4xl md:text-6xl font-serif mb-6">
          Watch Our Video
        </h1>

        {/* Play Button */}
        <div className="flex justify-center mb-8">
          <button className="w-20 h-20 rounded-full border border-white flex items-center justify-center hover:scale-120 transition">
            ▶
          </button>
        </div>

        <p className="text-lg md:text-2xl font-serif leading-relaxed">
          A modern restaurant with a menu that <br />
          will make your mouth water.
        </p>

        <p className="mt-4 text-sm tracking-widest text-gray-300">
          WILLIUM JOE – MASTER CHEF
        </p>
      </div>

      {/* Bottom Stats */}
      <div className="absolute bottom-0 w-full h-24 border-t border-amber-400/30">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center py-6 gap-6">
          <div className="flex text-center justify-center">
            <h2 className="text-3xl font-serif">150+</h2>
            <p className="text-xs tracking-widest text-yellow-200 ml-2 mt-3">DAILY ORDER</p>
          </div>
          <div className="flex text-center justify-center">
            <h2 className="text-3xl font-serif">82+</h2>
            <p className="text-xs tracking-widest text-yellow-200 ml-2 mt-3">SPECIAL DISHES</p>
          </div>
          <div className="flex text-center justify-center">
            <h2 className="text-3xl font-serif">35+</h2>
            <p className="text-xs tracking-widest text-yellow-200 ml-2 mt-3">EXPERT CHEF</p>
          </div>
          <div className="flex text-center justify-center">
            <h2 className="text-3xl font-serif">10+</h2>
            <p className="text-xs tracking-widest text-yellow-200 ml-2 mt-3">AWARDS WON</p>
          </div>
        </div>
      </div>
    </section>




     <section className="bg-black text-white py-24">
      {/* Heading */}
      <div className="text-center mb-16">
        <p className="text-amber-400 tracking-[0.35em] text-xs mb-3">
          RECENT UPDATES
        </p>
        <img className="w-70 h-25 ml-auto mr-auto" src="logo03.png" alt="" />
       
        <h2 className="text-4xl md:text-5xl font-serif">
          Upcoming Event
        </h2>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">
        {events.map((item, index) => (
          <div
            key={index}
            className="group relative overflow-hidden"
          >
            {/* Image */}
            <img
              src={item.img}
              alt=""
              className="h-[450px] w-full object-cover group-hover:scale-110 transition duration-700"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/55"></div>

            {/* Date */}
            <span className="absolute top-6 left-6 bg-amber-400 text-black text-xs px-3 py-1 tracking-widest">
              {item.date}
            </span>

            {/* Content */}
            <div className="absolute bottom-8 left-6 right-6">
              <p className="text-amber-400 text-xs tracking-[0.3em] mb-3">
                {item.tag}
              </p>
              <h3 className="font-serif text-lg leading-relaxed">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="text-center mt-16">
        <button className="border border-amber-400 text-amber-400 px-10 py-3 tracking-widest text-sm hover:bg-amber-400 hover:text-black transition">
          VIEW OUR BLOG
        </button>
      </div>
    </section>  
     <footer
      className="relative bg-black text-white bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/80 "></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-5 gap-12 items-center">

        {/* Left Menu */}
        <ul className="space-y-4 text-sm bg-black/10 tracking-widest">
          {["HOME", "MENUS", "ABOUT US", "OUR CHEFS", "CONTACT"].map(
            (item, i) => (
              <li
                key={i}
                className="text-gray-300 hover:text-amber-400 transition cursor-pointer"
              >
                {item}
              </li>
            )
          )}
        </ul>
        {/* Center Box */}
   <section className="relative  py-32 flex justify-center w-full col-span-3">
      {/* Pattern Background */}
      <div
        className="relative w-full max-w-4xl h-full px-6"
        style={{
          backgroundImage:
            "url('https://react.mediacity.co.in/delici/static/media/pattern-9.f48b0172fd5efab9684e.svg')",
          backgroundRepeat: "repeat",
        }}
      >
        

        {/* Content Box */}
        <div className="relative border h-115 border-amber-400/60 bg-black/70  md:px-20 text-center">
          {/* Logo */}
          <h2 className="text-3xl font-serif mb-6">
<div className="flex items-center ml-40 mb-10 gap-3">
  {/* Logo Image */}
  <img  src="logo.png" alt="Cooking Logo" className="w-14 h-14 object-contain" />
    <div className="leading-none">
    <h1 className="text-2xl font-extrabold text-amber-400 tracking-wide">
      Cooking
    </h1>
    <p className="text-xs text-gray-300 tracking-[0.3em]">
      S L O G A N
    </p>
  </div>
</div>
          <span className="block text-xs tracking-[0.35em] text-amber-400 mt-1">
              RESTAURANT
            </span>
          </h2>

          {/* Info */}
          <p className="text-sm text-gray-300 mb-2">
            Rajasthan St, jaipur City, seetapura 64, IN
          </p>
          <p className="text-sm text-gray-300 mb-2">
            booking@domainname.com
          </p>
          <p className="text-sm text-gray-300 mb-2">
            Booking Request : 91 + 6345255255
          </p>
          <p className="text-sm text-gray-300 mb-10">
            Open : 09:00 am – 01:00 pm
          </p>

          {/* Divider */}
          <div className="flex justify-center mb-5">
            <span className="w-2 h-2 bg-amber-400 mx-1"></span>
            <span className="w-2 h-2 bg-amber-400 mx-1"></span>
            <span className="w-2 h-2 bg-amber-400 mx-1"></span>
          </div>

          {/* Newsletter */}
          <h3 className="text-2xl font-serif mb-2">
            Get News & Offers
          </h3>
          <p className="text-xs text-gray-400 mb-8">
            Subscribe us & Get <span className="text-amber-400">25% Off.</span>
          </p>

          {/* Input */}
          <div className="flex max-w-md mx-auto">
            <div className="flex items-center bg-neutral-900 px-4 flex-1">
              <span className="mr-3 text-gray-400">✉</span>
              <input
                type="email"
                placeholder="Your email"
                className="bg-transparent outline-none text-sm text-white w-full py-3"
              />
            </div>
            <button className="bg-amber-400 text-black px-8 tracking-widest text-sm hover:bg-amber-300 transition">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>
    </section>
        {/* Right Menu */}
        <ul className="space-y-4 text-sm tracking-widest text-right">
          {[
            "FACEBOOK",
            "INSTAGRAM",
            "TWITTER",
            "YOUTUBE",
            "GOOGLE MAP",
          ].map((item, i) => (
            <li
              key={i}
              className="text-gray-300 hover:text-amber-400 transition cursor-pointer"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom bar */}
      <div className="relative  border-gray-700 text-center text-xs text-gray-400">
        © 2022 Restaurant. All Rights Reserved | Crafted by{" "}
        <span className="text-amber-400">Kalanidhi Themes</span>
      </div>
    </footer>
 </section>

 
 

 </section>
 
     
    </>
  );
}

export default App;
