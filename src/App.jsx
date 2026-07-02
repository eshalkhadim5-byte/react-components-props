function Header() {
    return <h1>My Team Members</h1>
}
function MemberCard(props) {
    return (
        <div>
            <h2>{props.name}</h2>
            <p>{props.role}</p>
        </div>
    )
}
function Footer() {
    return <p> 2025 My Team</p>
}
function App() {
    return (
        <div>
            <Header />
            <MemberCard name="Alice" role="Developer" />
            <MemberCard name="Sara" role="Designer" />
            <Footer />
        </div>
    )
}
export default App