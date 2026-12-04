"use strict";

function editOrDelete(event, editButton, editAction, deleteButton, deleteAction) {
    if (event.originalEvent.action !== undefined) {
        return event.originalEvent.action;
    } else {
        if (event.target.classList.contains(editButton)) {
            return storeAction(event, editAction);
        } else {
            if (event.target.classList.contains(deleteButton)) {
                return storeAction(event, deleteAction);
            } else {
                return [];
            }
        }
    }
}

function storeAction(event, action) {
    const itemReference = parseInt($(event.target).closest("tr").children("td.itemReference").html());
    const actionWithReference = [action, itemReference];
    event.originalEvent.action = actionWithReference;
    return action;
}