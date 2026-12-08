import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

class FilteredList extends Component {
    constructor(props) {
        super(props);

        this.state = {
            search: '',
            type: 'All'
        };
    }

    onSearch = (event) => {
        this.setState({
            search: event.target.value.toLowerCase()
        });
    }

    onFilter = (eventKey) => {
        this.setState({ type: eventKey });
    }

    // Items must match both search text and selected type.
    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .includes(this.state.search);

        const matchesType = this.state.type === 'All'
            || item.type === this.state.type;

        return matchesSearch && matchesType;
    }

    render() {
        return (
            <div className="filtered-list">
                <label htmlFor="search">Search produce</label>
                <input
                    id="search"
                    type="text"
                    placeholder="Search..."
                    value={this.state.search}
                    onChange={this.onSearch}
                />

                <DropdownButton
                    id="produce-type"
                    title={this.state.type === 'Vegetable'
                        ? 'Vegetables' : this.state.type}
                    onSelect={this.onFilter}
                >
                    <MenuItem eventKey="Fruit">Fruit</MenuItem>
                    <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
                    <MenuItem eventKey="All">All</MenuItem>
                </DropdownButton>

                <List items={this.props.items.filter(this.filterItem)} />
            </div>
        );
    }
}

export default FilteredList;
