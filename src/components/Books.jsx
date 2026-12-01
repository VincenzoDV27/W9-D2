import { Component } from "react";
import {
  Button,
  ButtonGroup,
  Card,
  Col,
  Container,
  Row,
} from "react-bootstrap";
import books from "../data/fantasy.json";

/* FORMATO DEL PREZZO IN EURO */
const euro = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
});

class Books extends Component {
  state = {
    order: "title",
  };
  render() {
    const sortedBooks = books.toSorted((a, b) => {
      if (this.state.order === "title") {
        return a.title.localeCompare(b.title);
      }
      if (this.state.order === "priceAsc") {
        return a.price - b.price;
      }
      return b.price - a.price;
    });
    return (
      <Container className="my-4">
        {/* BOTTONI DI ORDINAMENTO */}
        <ButtonGroup className="mb-3">
          <Button
            variant={this.state.order === "title" ? "dark" : "outline-dark"}
            onClick={() => this.setState({ order: "title" })}
          >
            Titolo
          </Button>
          <Button
            variant={this.state.order === "priceAsc" ? "dark" : "outline-dark"}
            onClick={() => this.setState({ order: "priceAsc" })}
          >
            Prezzo ↑
          </Button>
          <Button
            variant={this.state.order === "priceDesc" ? "dark" : "outline-dark"}
            onClick={() => this.setState({ order: "priceDesc" })}
          >
            Prezzo ↓
          </Button>
        </ButtonGroup>
        {/* GRIGLIA DELLE CARD */}
        <Row className="g-3">
          {sortedBooks.map((book) => (
            <Col xs={12} md={6} lg={3} key={book.asin}>
              <Card className="h-100">
                <Card.Img
                  variant="top"
                  src={book.img}
                  alt={book.title}
                  className="book-cover"
                />
                <Card.Body>
                  <Card.Title className="fs-6">{book.title}</Card.Title>
                  <Card.Text>{euro.format(book.price)}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    );
  }
}

export default Books;
