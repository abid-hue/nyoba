<template>
  <div>

    <!-- NAVBAR -->
    <nav class="navbar navbar-expand-lg bg-white shadow-sm">
      <div class="container">

        <a class="navbar-brand fw-bold text-primary">
          TechStore
        </a>

        <!-- SEARCH -->
        <div class="search-box mx-auto">
          <input
            type="text"
            class="form-control"
            placeholder="Cari produk..."
            v-model="search"
          >
        </div>

        <!-- CART -->
        <button
          class="btn btn-outline-dark position-relative"
          data-bs-toggle="offcanvas"
          data-bs-target="#cartCanvas"
        >
          🛒

          <span
            class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
          >
            {{ cart.length }}
          </span>
        </button>

      </div>
    </nav>


    <!-- PRODUCT -->
    <section class="py-5 bg-light">
      <div class="container">

        <h2 class="fw-bold mb-4">
          Produk
        </h2>

        <div class="row g-4">

          <div
            class="col-md-6 col-lg-3"
            v-for="item in filteredProducts"
            :key="item.id"
          >

            <div class="card border-0 shadow-sm product-card h-100">

              <div class="product-img">
                {{ item.image }}
              </div>

              <div class="card-body">

                <small class="text-muted">
                  {{ item.category }}
                </small>

                <h5 class="fw-bold mt-2">
                  {{ item.name }}
                </h5>

                <h6 class="text-primary my-3">
                  Rp {{ item.price.toLocaleString() }}
                </h6>

                <button
                  class="btn btn-dark w-100"
                  @click="addToCart(item)"
                >
                  + Keranjang
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>


    <!-- CART SIDEBAR -->
    <div
      class="offcanvas offcanvas-end"
      tabindex="-1"
      id="cartCanvas"
    >
      <div class="offcanvas-header">
        <h5>Keranjang</h5>
        <button
          class="btn-close"
          data-bs-dismiss="offcanvas"
        ></button>
      </div>

      <div class="offcanvas-body">

        <div
          v-if="cart.length > 0"
        >

          <div
            v-for="item in cart"
            :key="item.id"
            class="border-bottom pb-3 mb-3"
          >
            <h6 class="fw-bold">
              {{ item.name }}
            </h6>

            <small class="text-muted">
              Rp {{ item.price.toLocaleString() }}
            </small>
          </div>

          <hr>

          <h5 class="fw-bold">
            Total:
            Rp {{ totalPrice.toLocaleString() }}
          </h5>

          <button class="btn btn-primary w-100 mt-3">
            Checkout
          </button>

        </div>

        <div v-else>
          Keranjang kosong
        </div>

      </div>
    </div>

  </div>
</template>

<script>
export default {
  data() {
    return {
      search: "",

      cart: [],

      products: [
        {
          id: 1,
          image: "📱",
          name: "iPhone Style",
          category: "Smartphone",
          price: 4500000
        },
        {
          id: 2,
          image: "🎧",
          name: "Wireless Headset",
          category: "Audio",
          price: 650000
        },
        {
          id: 3,
          image: "⌚",
          name: "Smart Watch",
          category: "Wearable",
          price: 950000
        },
        {
          id: 4,
          image: "💻",
          name: "Laptop Pro",
          category: "Laptop",
          price: 8200000
        }
      ]
    }
  },

  computed: {

    filteredProducts() {
      return this.products.filter(product =>
        product.name
          .toLowerCase()
          .includes(this.search.toLowerCase())
      )
    },

    totalPrice() {
      return this.cart.reduce(
        (total, item) => total + item.price,
        0
      )
    }

  },

  methods: {

    addToCart(product) {
      this.cart.push(product)
    }

  }
}
</script>

<style>
.search-box{
  width:350px;
}

.product-card{
  border-radius:18px;
  overflow:hidden;
  transition:0.3s;
}

.product-card:hover{
  transform:translateY(-8px);
}

.product-img{
  height:220px;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:80px;
  background:#f8f9fa;
}
</style>