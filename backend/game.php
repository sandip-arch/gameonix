<?php
// 1. Basic Headers
// header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

// 2. Basic Connection Settings
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "gameonix"; // CHANGE THIS to your database name

// Create connection (Procedural / Basic style)
$conn = mysqli_connect($servername, $username, $password, $dbname);

// Check connection
if (!$conn) {
    // If it fails, stop everything and show error
    die(json_encode(["status" => "error", "message" => "Connection failed: " . mysqli_connect_error()]));
}

// 3. Run Query
$sql = "SELECT * FROM matches";
$result = mysqli_query($conn, $sql);

// 4. Check if query worked
if ($result) {
    // Check if there are any rows
    if (mysqli_num_rows($result) > 0) {
        $data = array();
        
        // Loop through each row and add to array
        while($row = mysqli_fetch_assoc($result)) {
            $data[] = $row;
        }

        // Send Success JSON
        echo json_encode([
            "status" => "success",
            "count" => count($data),
            "data" => $data
        ]);
    } else {
        // No rows found
        echo json_encode(["status" => "empty", "message" => "No matches found"]);
    }
} else {
    // SQL Error
    echo json_encode(["status" => "error", "message" => "Error: " . mysqli_error($conn)]);
}

// 5. Close Connection
mysqli_close($conn);
?>