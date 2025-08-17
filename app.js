// تخزين الطلبات في LocalStorage
let orders = JSON.parse(localStorage.getItem('orders')) || [];

// إضافة طلب جديد
const orderForm = document.getElementById('orderForm');
if(orderForm){
    orderForm.addEventListener('submit', function(e){
        e.preventDefault();
        const name = document.getElementById('customerName').value;
        const address = document.getElementById('customerAddress').value;
        const order = document.getElementById('customerOrder').value;
        const newOrder = {name, address, order, status: 'متاح'};
        orders.push(newOrder);
        localStorage.setItem('orders', JSON.stringify(orders));
        displayOrders();
        orderForm.reset();
    });
}

// عرض الطلبات للزبائن
function displayOrders(){
    const ordersList = document.querySelector('#ordersList ul');
    if(ordersList){
        ordersList.innerHTML = '';
        orders.forEach((o, index)=>{
            ordersList.innerHTML += `<li>${o.name} - ${o.address} - ${o.order} - ${o.status}</li>`;
        });
    }

    // عرض الطلبات للمندوبين
    const availableOrders = document.getElementById('availableOrders');
    if(availableOrders){
        availableOrders.innerHTML = '';
        orders.forEach((o, index)=>{
            if(o.status === 'متاح'){
                availableOrders.innerHTML += `<li>${o.name} - ${o.address} - ${o.order} <button onclick="takeOrder(${index})">استلام الطلب</button></li>`;
            }
        });
    }

    // عرض الطلبات للإدارة
    const allOrders = document.getElementById('allOrders');
    if(allOrders){
        allOrders.innerHTML = '';
        orders.forEach((o, index)=>{
            allOrders.innerHTML += `<li>${o.name} - ${o.address} - ${o.order} - ${o.status}</li>`;
        });
    }
}

// المندوب يستلم الطلب
function takeOrder(index){
    orders[index].status = 'تم الاستلام';
    localStorage.setItem('orders', JSON.stringify(orders));
    displayOrders();
}

// تشغيل العرض عند التحميل
displayOrders();