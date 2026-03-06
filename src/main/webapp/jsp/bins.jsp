<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>
<!DOCTYPE html>
<html>
<head>
    <title>Bin Data</title>
    <link rel="stylesheet" href="../css/styles.css">
</head>
<body>
    <h2>Bin Data from Database</h2>
    <table border="1">
        <tr>
            <th>ID</th>
            <th>Type</th>
            <th>Capacity</th>
            <th>Current Level</th>
            <th>Building</th>
        </tr>
        <c:forEach var="bin" items="${bins}">
            <tr>
                <td>${bin.id}</td>
                <td>${bin.type}</td>
                <td>${bin.capacity}</td>
                <td>${bin.currentLevel}</td>
                <td>${bin.buildingName}</td>
            </tr>
        </c:forEach>
    </table>
    <a href="../index.html">Back to Home</a>
</body>
</html>