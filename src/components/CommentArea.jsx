import { Component } from "react";
import { COMMENTS_URL, authHeaders } from "../config";
import CommentList from "./CommentList";
import AddComment from "./AddComment";
import { Spinner } from "react-bootstrap";

class CommentArea extends Component {
  state = {
    comments: [],
    error: "",
    isLoading: true,
  };

  /* PARTE QUANDO IL COMPONENTE COMPARE */
  componentDidMount() {
    this.fetchComments();
  }

  /* CHIAMATA API GET */
  /* CHIAMATA API GET */
  fetchComments = async () => {
    try {
      const response = await fetch(COMMENTS_URL + this.props.asin, {
        headers: authHeaders(),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const comments = await response.json();
      this.setState({ comments, error: "" });
    } catch (error) {
      this.setState({ error: `Caricamento non riuscito (${error.message})` });
    } finally {
      this.setState({ isLoading: false });
    }
  };

  /* CHIAMATA API DELETE */
  deleteComment = async (id) => {
    try {
      const response = await fetch(COMMENTS_URL + id, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      /* TOLGO DALLO STATE LA RECENSIONE ELIMINATA */
      this.setState((prevState) => ({
        comments: prevState.comments.filter((comment) => comment._id !== id),
        error: "",
      }));
    } catch (error) {
      this.setState({ error: `Eliminazione non riuscita (${error.message})` });
    }
  };

  render() {
    return (
      <>
        <AddComment
          asin={this.props.asin}
          onCommentAdded={this.fetchComments}
        />
        {this.state.error && <p className="text-danger">{this.state.error}</p>}
        <h6 className="fw-bold">Recensioni</h6>
        {this.state.isLoading && <Spinner animation="border" />}
        {!this.state.isLoading &&
          !this.state.error &&
          this.state.comments.length === 0 && <p>Nessuna recensione</p>}
        <CommentList
          comments={this.state.comments}
          onDelete={this.deleteComment}
        />
      </>
    );
  }
}

export default CommentArea;
