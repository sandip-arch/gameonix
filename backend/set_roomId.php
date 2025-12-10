<?php
// 1. Allow Access & Set Headers
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");

// 2. Database Connection
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "gameonix";

$conn = mysqli_connect($servername, $username, $password, $dbname);

if (!$conn) {
    die(json_encode(["status" => "error", "message" => "Connection Failed: " . mysqli_connect_error()]));
}

// 3. Check for POST Request
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["status" => "error", "message" => "Invalid Request Method"]);
    exit();
}

// 4. Get Data
$match_id = mysqli_real_escape_string($conn, $_POST['match_id'] ?? '');
$room_id = mysqli_real_escape_string($conn, $_POST['room_id'] ?? '');
$room_pass = mysqli_real_escape_string($conn, $_POST['room_pass'] ?? '');

if (empty($match_id)) {
    echo json_encode(["status" => "error", "message" => "Match ID is required"]);
    exit();
}

// 5. Update Database
$sql = "UPDATE matches 
        SET room_id = '$room_id', room_pass = '$room_pass' 
        WHERE match_id = '$match_id'";

if (mysqli_query($conn, $sql)) {
    // Check if any row was actually affected (optional, but good for debugging)
    if (mysqli_affected_rows($conn) >= 0) {
        echo json_encode(["status" => "success", "message" => "Room details updated"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Match ID not found"]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "SQL Error: " . mysqli_error($conn)]);
}

mysqli_close($conn);



?>