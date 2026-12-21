import SwiftUI
@main struct BookCartApp: App {
    var body: some Scene { WindowGroup { BookCartView() } }
}
struct BookCartView: View {
    @State private var username = ""
    @State private var password = ""
    @State private var error = false
    @State private var signedIn = false
    @State private var count = 0
    @State private var confirmed = false
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                if signedIn {
                    Text("BookCart Home").font(.title).accessibilityIdentifier("home-title")
                    Text("Cart items")
                    Text(String(count)).accessibilityIdentifier("cart-count")
                    Button("Add book") { count = 1; confirmed = false }.accessibilityIdentifier("add-book")
                    Button("Checkout") { if count > 0 { count = 0; confirmed = true } }.disabled(count == 0).accessibilityIdentifier("checkout")
                    if confirmed { Text("Order confirmed").accessibilityIdentifier("order-confirmed") }
                    Button("Sign out") { signedIn = false; count = 0; confirmed = false; username = ""; password = ""; error = false }.accessibilityIdentifier("sign-out")
                } else {
                    Text("BookCart Demo").font(.title)
                    TextField("Username", text: $username).textFieldStyle(.roundedBorder).autocorrectionDisabled().textInputAutocapitalization(.never).accessibilityIdentifier("username")
                    SecureField("Password", text: $password).textFieldStyle(.roundedBorder).accessibilityIdentifier("password")
                    if error { Text("Invalid demo credentials").accessibilityIdentifier("login-error") }
                    Button("Sign in") {
                        if username == "demo" && password == "demo-password" { signedIn = true; error = false } else { error = true }
                    }.accessibilityIdentifier("login")
                }
            }.padding()
        }
    }
}
