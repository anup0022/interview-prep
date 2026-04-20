import { Topic } from '../../types';

export const phpTopic: Topic = {
  id: 'php',
  title: 'PHP',
  icon: 'PH',
  color: '#777bb4',
  accentColor: '#5a5d8e',
  description:
    'Master PHP from basics to frameworks - build dynamic web applications and REST APIs.',
  subtopics: [
    {
      id: 'php-getting-started',
      title: 'Getting Started & Installation',
      description:
        'Install PHP, configure your environment with XAMPP or MAMP, understand php.ini, and run your first script from the CLI and built-in dev server.',
      completed: false,
      steps: [
        {
          emoji: '🐘',
          title: 'Step 1: Install PHP via XAMPP (5 minutes)',
          content:
            'Download and install XAMPP from apachefriends.org. XAMPP bundles PHP, MySQL, and Apache together so you get a complete development environment in one install. On macOS you can also use MAMP or Homebrew (`brew install php`).',
          code: `# Check PHP version after installation
php -v

# Check where PHP is installed
which php

# List loaded PHP modules
php -m`,
          language: 'bash',
          tip: 'On Windows, add XAMPP\'s PHP folder (C:\\xampp\\php) to your system PATH so you can run php from any terminal.',
        },
        {
          emoji: '⚙️',
          title: 'Step 2: Understand php.ini Configuration (5 minutes)',
          content:
            'php.ini is the main configuration file for PHP. It controls error reporting, memory limits, file upload sizes, and which extensions are loaded. You can find its location with `php --ini`.',
          code: `<?php
// Check important php.ini settings programmatically
echo "PHP Version: " . phpversion() . "\\n";
echo "Memory Limit: " . ini_get('memory_limit') . "\\n";
echo "Max Execution Time: " . ini_get('max_execution_time') . "s\\n";
echo "Upload Max Filesize: " . ini_get('upload_max_filesize') . "\\n";
echo "Config file: " . php_ini_loaded_file() . "\\n";

// List all loaded extensions
$extensions = get_loaded_extensions();
echo "Loaded extensions: " . count($extensions) . "\\n";
?>`,
          language: 'php',
          tip: 'During development, set display_errors = On and error_reporting = E_ALL in php.ini to see all errors.',
        },
        {
          emoji: '🚀',
          title: 'Step 3: Run Your First PHP Script (5 minutes)',
          content:
            'Create an index.php file and run it using the built-in PHP development server. No need for Apache or Nginx during development.',
          code: `<?php
// Save as index.php
echo "Hello, PHP!\\n";

// Variables and basic output
$name = "World";
$version = phpversion();

echo "Hello, $name! Running PHP $version\\n";
?>`,
          language: 'php',
        },
        {
          emoji: '📦',
          title: 'Step 4: Set Up Composer (5 minutes)',
          content:
            'Composer is the standard dependency manager for PHP, similar to npm for Node.js. Install it from getcomposer.org. It uses composer.json to define project dependencies and autoload configuration.',
          code: `# Install Composer globally
# Download from https://getcomposer.org/download/

# Initialize a new project
composer init

# Install a package
composer require monolog/monolog

# Generate autoload files
composer dump-autoload

# Use autoload in your PHP file
# require_once __DIR__ . '/vendor/autoload.php';`,
          language: 'bash',
          tip: 'Always commit composer.json and composer.lock to version control, but add /vendor to .gitignore.',
        },
      ],
    },
    {
      id: 'php-syntax',
      title: 'PHP Syntax Basics',
      description:
        'Learn PHP variables, data types, operators, output functions, string interpolation, type casting, and constants.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Variables and Data Types (5 minutes)',
          content:
            'PHP variables start with $ and are dynamically typed — no declaration keyword needed. PHP has 8 primitive types: int, float, string, bool, array, object, null, and resource.',
          code: `<?php
$name = "Alice";        // string
$age = 30;              // int
$price = 19.99;         // float
$isActive = true;       // bool
$nothing = null;        // null
$items = [1, 2, 3];    // array

// Type checking
echo gettype($name) . "\\n";    // string
echo is_string($name) . "\\n";  // 1 (true)
var_dump($age);                 // int(30)
?>`,
          language: 'php',
          tip: 'Use var_dump() instead of echo for debugging — it shows both type and value.',
        },
        {
          emoji: '💬',
          title: 'Step 2: Output and String Interpolation (5 minutes)',
          content:
            'echo outputs one or more strings (no return value); print outputs one string (returns 1). Double-quoted strings support variable interpolation, single-quoted strings do not.',
          code: `<?php
$name = "Alice";
$age = 30;

// Double quotes - variable interpolation works
echo "Name: $name, Age: $age\\n";
echo "Price: {$price} dollars\\n";

// Single quotes - no interpolation
echo 'Hello $name\\n'; // prints literally: Hello $name\\n

// Concatenation with dot operator
echo 'Hello ' . $name . '!' . "\\n";

// Heredoc syntax
$html = <<<HTML
<div>
    <h1>$name</h1>
    <p>Age: $age</p>
</div>
HTML;
echo $html;
?>`,
          language: 'php',
        },
        {
          emoji: '🔄',
          title: 'Step 3: Type Casting and Operators (5 minutes)',
          content:
            'Type casting uses (int), (float), (string), (bool), (array), (object) syntax. PHP also has the null coalescing operator ?? and spaceship operator <=>.',
          code: `<?php
declare(strict_types=1);

// Type casting
$strNum = "42";
$num = (int) $strNum;
echo gettype($num) . "\\n"; // integer

$floatNum = (float) "3.14";
$boolVal = (bool) "";  // false

// Null coalescing operator
$username = $_GET['user'] ?? 'guest';
echo "User: $username\\n";

// Null coalescing assignment
$config['debug'] ??= false;

// Spaceship operator (returns -1, 0, or 1)
echo 1 <=> 2;  // -1
echo 2 <=> 2;  // 0
echo 3 <=> 2;  // 1
?>`,
          language: 'php',
        },
        {
          emoji: '📌',
          title: 'Step 4: Constants and Strict Types (3 minutes)',
          content:
            'Constants are defined with define() or const and cannot be changed after definition. Enable strict typing with declare(strict_types=1) at the top of a file.',
          code: `<?php
declare(strict_types=1);

// Constants
define('APP_NAME', 'MyApp');
const VERSION = '1.0.0';
echo APP_NAME . " v" . VERSION . "\\n";

// Constants are global and immutable
// APP_NAME = 'Other'; // Error!

// PHP_INT_MAX, PHP_FLOAT_MAX etc. are predefined constants
echo "Max int: " . PHP_INT_MAX . "\\n";
echo "PHP_EOL is the line ending for current OS\\n";
?>`,
          language: 'php',
          tip: 'declare(strict_types=1) only affects the file it is declared in, not included files.',
        },
      ],
    },
    {
      id: 'php-control',
      title: 'Control Structures & Functions',
      description:
        'Master control flow with if/else, switch, loops, the PHP 8 match expression, functions, arrow functions, named arguments, and return types.',
      completed: false,
      steps: [
        {
          emoji: '🔀',
          title: 'Step 1: Conditionals and Match Expression (5 minutes)',
          content:
            'if/elseif/else works like most C-style languages. The match expression (PHP 8+) is a strict comparison alternative to switch with no fallthrough.',
          code: `<?php
declare(strict_types=1);

// if/elseif/else
$score = 85;
if ($score >= 90) {
    $grade = 'A';
} elseif ($score >= 80) {
    $grade = 'B';
} else {
    $grade = 'C';
}

// Match expression (PHP 8+) - strict comparison, no fallthrough
function getStatusLabel(int $code): string {
    return match($code) {
        200 => 'OK',
        301 => 'Moved Permanently',
        404 => 'Not Found',
        500 => 'Internal Server Error',
        default => 'Unknown',
    };
}

echo getStatusLabel(404) . "\\n"; // Not Found
?>`,
          language: 'php',
          tip: 'match uses strict comparison (===) unlike switch which uses loose comparison (==).',
        },
        {
          emoji: '🔁',
          title: 'Step 2: Loops and Iteration (5 minutes)',
          content:
            'PHP supports for, while, do-while, and foreach loops. foreach is the primary loop for iterating arrays with key => value syntax.',
          code: `<?php
// foreach with key => value
$user = ['name' => 'Alice', 'age' => 30, 'role' => 'admin'];
foreach ($user as $key => $value) {
    echo "$key: $value\\n";
}

// for loop
for ($i = 0; $i < 5; $i++) {
    echo $i . " ";
}
echo "\\n";

// while with break/continue
$numbers = [1, 2, 3, 4, 5, 6, 7, 8];
$i = 0;
while ($i < count($numbers)) {
    if ($numbers[$i] % 2 !== 0) {
        $i++;
        continue; // skip odd numbers
    }
    echo $numbers[$i] . " ";
    $i++;
}
?>`,
          language: 'php',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Functions and Arrow Functions (5 minutes)',
          content:
            'Functions support type declarations for parameters and return types. Arrow functions use fn($x) => $x * 2 syntax for single-expression closures.',
          code: `<?php
declare(strict_types=1);

// Typed function
function add(int $a, int $b): int {
    return $a + $b;
}

// Arrow function (single expression)
$double = fn(int $n): int => $n * 2;
echo $double(5) . "\\n"; // 10

// Nullable return type
function findUser(int $id): ?array {
    return $id === 1 ? ['name' => 'Alice'] : null;
}

// Union types (PHP 8+)
function format(int|float $num): string {
    return number_format($num, 2);
}

// Variadic function with spread operator
function sum(int ...$nums): int {
    return array_sum($nums);
}
echo sum(1, 2, 3, 4, 5) . "\\n"; // 15
?>`,
          language: 'php',
        },
        {
          emoji: '🏷️',
          title: 'Step 4: Named Arguments (PHP 8+) (3 minutes)',
          content:
            'Named arguments allow passing args by name in any order, making function calls more readable and allowing you to skip optional parameters.',
          code: `<?php
declare(strict_types=1);

function createUser(string $name, int $age, string $role = 'user'): array {
    return ['name' => $name, 'age' => $age, 'role' => $role];
}

// Named arguments - order doesn't matter
$admin = createUser(name: 'Alice', age: 30, role: 'admin');
$user = createUser(age: 25, name: 'Bob'); // skip optional, any order

// Works with built-in functions too
$result = str_contains(haystack: 'Hello World', needle: 'World');
$encoded = htmlspecialchars(string: '<script>', encoding: 'UTF-8');
?>`,
          language: 'php',
          tip: 'Named arguments are especially useful for functions with many optional parameters.',
        },
      ],
    },
    {
      id: 'php-arrays-strings',
      title: 'Arrays & Strings',
      description:
        'Work with indexed arrays, associative arrays, multidimensional arrays, array functions, string manipulation functions, and regular expressions.',
      completed: false,
      steps: [
        {
          emoji: '📦',
          title: 'Step 1: Array Types and Creation (5 minutes)',
          content:
            'PHP has indexed arrays (numeric keys), associative arrays (string keys), and multidimensional arrays. The short syntax [] is preferred over array().',
          code: `<?php
// Indexed array
$fruits = ['apple', 'banana', 'cherry'];

// Associative array
$user = [
    'name' => 'Alice',
    'email' => 'alice@example.com',
    'skills' => ['PHP', 'MySQL', 'Laravel'],
];

// Array destructuring
['name' => $name, 'email' => $email] = $user;
echo "$name ($email)\\n";

// Range and fill
$nums = range(1, 10);       // [1, 2, ..., 10]
$zeros = array_fill(0, 5, 0); // [0, 0, 0, 0, 0]
?>`,
          language: 'php',
        },
        {
          emoji: '🔧',
          title: 'Step 2: Array Functions — map, filter, reduce (5 minutes)',
          content:
            'array_map applies a callback to each element, array_filter removes elements by condition, and array_reduce folds an array to a single value.',
          code: `<?php
$numbers = [1, 2, 3, 4, 5, 6, 7, 8];

// Filter: keep even numbers
$evens = array_filter($numbers, fn($n) => $n % 2 === 0);

// Map: double each number
$doubled = array_map(fn($n) => $n * 2, $numbers);

// Reduce: sum all numbers
$sum = array_reduce($numbers, fn($carry, $n) => $carry + $n, 0);

echo "Evens: " . implode(', ', $evens) . "\\n";
echo "Doubled: " . implode(', ', $doubled) . "\\n";
echo "Sum: $sum\\n";

// Sorting
$arr = [3, 1, 4, 1, 5];
sort($arr);           // [1, 1, 3, 4, 5]
usort($arr, fn($a, $b) => $b <=> $a); // descending
?>`,
          language: 'php',
        },
        {
          emoji: '🔤',
          title: 'Step 3: String Functions (5 minutes)',
          content:
            'Common string functions include strlen, strpos, substr, strtolower, strtoupper, trim. explode splits a string, implode joins an array.',
          code: `<?php
$csv = "PHP,MySQL,Laravel,Composer";
$parts = explode(',', $csv);
echo "First: " . $parts[0] . ", Count: " . count($parts) . "\\n";

$joined = implode(' | ', $parts);
echo $joined . "\\n"; // PHP | MySQL | Laravel | Composer

// Common functions
echo strlen('Hello') . "\\n";          // 5
echo strtolower('HELLO') . "\\n";      // hello
echo strtoupper('hello') . "\\n";      // HELLO
echo trim('  hello  ') . "\\n";        // hello
echo substr('Hello World', 0, 5) . "\\n"; // Hello
echo str_replace('World', 'PHP', 'Hello World') . "\\n";

// PHP 8 string functions
echo str_contains('Hello World', 'World') ? 'Yes' : 'No';
echo str_starts_with('Hello', 'He') ? 'Yes' : 'No';
?>`,
          language: 'php',
        },
        {
          emoji: '🔍',
          title: 'Step 4: Regular Expressions (3 minutes)',
          content:
            'preg_match and preg_replace handle regex matching and replacement in PHP. preg_match returns 1 on match, 0 on no match.',
          code: `<?php
// Validate email with regex
$email = "user@example.com";
if (preg_match('/^[\\w.+-]+@[\\w-]+\\.[a-z]{2,}$/i', $email)) {
    echo "Valid email\\n";
}

// Extract matches
$str = "Born on 1990-05-15";
if (preg_match('/(\\d{4})-(\\d{2})-(\\d{2})/', $str, $matches)) {
    echo "Year: {$matches[1]}, Month: {$matches[2]}\\n";
}

// Replace
$cleaned = preg_replace('/[^a-zA-Z0-9]/', '', 'Hello, World! 123');
echo $cleaned . "\\n"; // HelloWorld123
?>`,
          language: 'php',
          tip: 'For simple checks, prefer str_contains/str_starts_with (PHP 8+) over regex — they are faster and more readable.',
        },
      ],
    },
    {
      id: 'php-oop',
      title: 'Object-Oriented PHP',
      description:
        'Build classes with properties, methods, constructors, inheritance, interfaces, abstract classes, traits, namespaces, and PSR-4 autoloading.',
      completed: false,
      steps: [
        {
          emoji: '🏗️',
          title: 'Step 1: Classes and Constructor Promotion (5 minutes)',
          content:
            'PHP 8+ supports constructor promotion to reduce boilerplate. Visibility modifiers: public (anywhere), protected (class + children), private (class only).',
          code: `<?php
declare(strict_types=1);

// PHP 8 constructor promotion
class User {
    public function __construct(
        public readonly string $name,
        public string $email,
        private int $age = 0,
    ) {}

    public function greet(): string {
        return "Hello, I'm {$this->name}, age {$this->age}";
    }
}

$user = new User('Alice', 'alice@test.com', 30);
echo $user->greet() . "\\n";
echo $user->name . "\\n"; // OK - public
// $user->name = 'Bob';   // Error - readonly
?>`,
          language: 'php',
        },
        {
          emoji: '📐',
          title: 'Step 2: Interfaces and Abstract Classes (5 minutes)',
          content:
            'Interfaces define method contracts. Abstract classes can contain both implemented and abstract methods. A class can implement multiple interfaces but extend only one class.',
          code: `<?php
declare(strict_types=1);

interface Publishable {
    public function publish(): void;
    public function isPublished(): bool;
}

abstract class Content implements Publishable {
    protected bool $published = false;

    public function __construct(
        protected readonly string $title,
        protected string $body,
    ) {}

    public function isPublished(): bool {
        return $this->published;
    }

    abstract public function getExcerpt(): string;
}

class Article extends Content {
    public function publish(): void {
        $this->published = true;
    }

    public function getExcerpt(): string {
        return substr($this->body, 0, 100) . '...';
    }
}

$article = new Article('PHP OOP', 'Learn object-oriented PHP...');
$article->publish();
echo $article->getExcerpt() . "\\n";
?>`,
          language: 'php',
        },
        {
          emoji: '🧩',
          title: 'Step 3: Traits and Enums (5 minutes)',
          content:
            'Traits provide horizontal code reuse — a class can use multiple traits. Enums (PHP 8.1+) define a fixed set of possible values with optional backing types.',
          code: `<?php
declare(strict_types=1);

trait Timestampable {
    public \\DateTimeImmutable $createdAt;
    public function initTimestamps(): void {
        $this->createdAt = new \\DateTimeImmutable();
    }
}

enum Status: string {
    case Active = 'active';
    case Inactive = 'inactive';
    case Pending = 'pending';

    public function label(): string {
        return match($this) {
            self::Active => 'Active User',
            self::Inactive => 'Inactive User',
            self::Pending => 'Pending Approval',
        };
    }
}

class Profile {
    use Timestampable;

    public function __construct(
        public string $name,
        public Status $status = Status::Active,
    ) {
        $this->initTimestamps();
    }
}

$p = new Profile('Alice');
echo $p->status->value . "\\n";  // active
echo $p->status->label() . "\\n"; // Active User
?>`,
          language: 'php',
        },
        {
          emoji: '📂',
          title: 'Step 4: Namespaces and PSR-4 Autoloading (5 minutes)',
          content:
            'Namespaces prevent naming conflicts and map to directory structure via PSR-4. Composer handles autoloading so you never need manual require statements.',
          code: `// composer.json - PSR-4 autoload config
{
    "autoload": {
        "psr-4": {
            "App\\\\": "src/"
        }
    }
}

// src/Models/User.php
<?php
namespace App\\Models;

class User {
    public function __construct(
        public string $name,
    ) {}
}

// src/index.php
<?php
require_once __DIR__ . '/../vendor/autoload.php';

use App\\Models\\User;

$user = new User('Alice');
echo $user->name;`,
          language: 'php',
          tip: 'Run `composer dump-autoload` after changing autoload config in composer.json.',
        },
      ],
    },
    {
      id: 'php-forms',
      title: 'Working with Forms',
      description:
        'Handle form data with $_GET and $_POST, validate and sanitize input, protect against CSRF, and manage file uploads.',
      completed: false,
      steps: [
        {
          emoji: '📝',
          title: 'Step 1: Handling GET and POST Data (5 minutes)',
          content:
            '$_GET contains URL query parameters; $_POST contains form body data for POST requests. Always validate and sanitize user input before using it.',
          code: `<?php
// Handling a simple form submission
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = $_POST['name'] ?? '';
    $email = $_POST['email'] ?? '';

    echo "Received: $name, $email\\n";
}

// GET parameters from URL: /search?q=php&page=2
$query = $_GET['q'] ?? '';
$page = (int) ($_GET['page'] ?? 1);
?>

<!-- HTML form -->
<form method="POST" action="/submit.php">
    <input type="text" name="name" required>
    <input type="email" name="email" required>
    <button type="submit">Submit</button>
</form>`,
          language: 'php',
        },
        {
          emoji: '🛡️',
          title: 'Step 2: Validation and Sanitization (5 minutes)',
          content:
            'filter_input() and filter_var() sanitize and validate data with built-in filters. htmlspecialchars() prevents XSS by encoding HTML entities.',
          code: `<?php
// Sanitize and validate
$name = filter_input(INPUT_POST, 'name', FILTER_SANITIZE_SPECIAL_CHARS);
$email = filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL);
$age = filter_input(INPUT_POST, 'age', FILTER_VALIDATE_INT);

$errors = [];
if (empty($name)) $errors[] = 'Name is required';
if (!$email) $errors[] = 'Valid email is required';
if ($age === false) $errors[] = 'Age must be a number';

if (empty($errors)) {
    // Safe to use - XSS prevention on output
    echo "Welcome, " . htmlspecialchars($name, ENT_QUOTES, 'UTF-8') . "!";
} else {
    foreach ($errors as $error) {
        echo "<p class='error'>$error</p>";
    }
}
?>`,
          language: 'php',
          tip: 'Always sanitize on input AND escape on output — defense in depth.',
        },
        {
          emoji: '🔒',
          title: 'Step 3: CSRF Protection (5 minutes)',
          content:
            'CSRF tokens should be generated per session and verified on form submission. Use random_bytes() for generation and hash_equals() for timing-safe comparison.',
          code: `<?php
session_start();

// Generate CSRF token
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Verify CSRF token (timing-safe comparison)
    if (!hash_equals($_SESSION['csrf_token'], $_POST['csrf_token'] ?? '')) {
        die('Invalid CSRF token');
    }
    // Process form safely...
    echo "Form submitted securely!";
}
?>

<!-- Include token in every form -->
<form method="POST">
    <input type="hidden" name="csrf_token"
           value="<?= htmlspecialchars($_SESSION['csrf_token']) ?>">
    <input type="text" name="data">
    <button type="submit">Submit</button>
</form>`,
          language: 'php',
        },
        {
          emoji: '📎',
          title: 'Step 4: File Uploads (5 minutes)',
          content:
            '$_FILES contains uploaded file information. Use move_uploaded_file() to safely move files from temp to permanent location. Always validate file type and size.',
          code: `<?php
if (isset($_FILES['avatar']) && $_FILES['avatar']['error'] === UPLOAD_ERR_OK) {
    $file = $_FILES['avatar'];

    // Validate file type
    $allowed = ['image/jpeg', 'image/png', 'image/webp'];
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mimeType = $finfo->file($file['tmp_name']);

    if (!in_array($mimeType, $allowed)) {
        die('Invalid file type');
    }

    // Validate file size (max 2MB)
    if ($file['size'] > 2 * 1024 * 1024) {
        die('File too large');
    }

    // Generate safe filename
    $ext = pathinfo($file['name'], PATHINFO_EXTENSION);
    $safeName = bin2hex(random_bytes(16)) . '.' . $ext;

    // Move to uploads directory
    move_uploaded_file($file['tmp_name'], "uploads/$safeName");
    echo "Uploaded: $safeName";
}
?>`,
          language: 'php',
          tip: 'Never trust the file extension from $_FILES — always check the MIME type with finfo.',
        },
      ],
    },
    {
      id: 'php-files',
      title: 'File Handling',
      description:
        'Read and write files with fopen/fread/fwrite/fclose, use convenience functions, parse CSV data, work with JSON, and manage directories.',
      completed: false,
      steps: [
        {
          emoji: '📄',
          title: 'Step 1: Reading and Writing Files (5 minutes)',
          content:
            'file_get_contents() reads an entire file to a string. file_put_contents() writes a string to a file. For more control, use fopen() with modes: r (read), w (write/truncate), a (append).',
          code: `<?php
// Quick read/write
file_put_contents('hello.txt', "Hello, PHP!\\n");
$content = file_get_contents('hello.txt');
echo $content;

// Append to file
file_put_contents('log.txt', date('Y-m-d H:i:s') . " - Event\\n", FILE_APPEND);

// fopen for more control
$fp = fopen('data.txt', 'w');
fwrite($fp, "Line 1\\n");
fwrite($fp, "Line 2\\n");
fclose($fp);

// Read line by line (memory efficient for large files)
$fp = fopen('data.txt', 'r');
while (($line = fgets($fp)) !== false) {
    echo trim($line) . "\\n";
}
fclose($fp);
?>`,
          language: 'php',
          tip: 'Always check file_exists() before reading and use proper error handling with try/catch.',
        },
        {
          emoji: '📊',
          title: 'Step 2: Working with JSON (5 minutes)',
          content:
            'json_encode() converts PHP values to JSON; json_decode() parses JSON into PHP values. Use the second parameter of json_decode to get associative arrays.',
          code: `<?php
$users = [
    ['id' => 1, 'name' => 'Alice', 'email' => 'alice@test.com'],
    ['id' => 2, 'name' => 'Bob', 'email' => 'bob@test.com'],
];

// Write JSON file
$json = json_encode($users, JSON_PRETTY_PRINT);
file_put_contents('users.json', $json);

// Read JSON file
$data = json_decode(file_get_contents('users.json'), true);
foreach ($data as $user) {
    echo "{$user['name']} - {$user['email']}\\n";
}

// Check for JSON errors
$invalid = json_decode('invalid json', true);
if (json_last_error() !== JSON_ERROR_NONE) {
    echo "JSON Error: " . json_last_error_msg() . "\\n";
}
?>`,
          language: 'php',
        },
        {
          emoji: '📋',
          title: 'Step 3: CSV Operations (5 minutes)',
          content:
            'fgetcsv() reads a CSV line into an array; fputcsv() writes an array as a CSV line. Useful for data import/export features.',
          code: `<?php
$users = [
    ['id' => 1, 'name' => 'Alice', 'email' => 'alice@test.com'],
    ['id' => 2, 'name' => 'Bob', 'email' => 'bob@test.com'],
];

// Write CSV
$fp = fopen('users.csv', 'w');
fputcsv($fp, ['ID', 'Name', 'Email']); // header
foreach ($users as $user) {
    fputcsv($fp, $user);
}
fclose($fp);

// Read CSV back
$fp = fopen('users.csv', 'r');
$header = fgetcsv($fp);
while (($row = fgetcsv($fp)) !== false) {
    $record = array_combine($header, $row);
    echo "{$record['Name']} ({$record['Email']})\\n";
}
fclose($fp);
?>`,
          language: 'php',
        },
        {
          emoji: '📁',
          title: 'Step 4: Directory Operations (3 minutes)',
          content:
            'is_dir(), mkdir(), scandir(), and rmdir() handle directory operations. Use recursive flag for nested directories.',
          code: `<?php
// Create directory (recursive)
if (!is_dir('uploads/images')) {
    mkdir('uploads/images', 0755, true);
}

// List directory contents
$files = scandir('uploads');
foreach ($files as $file) {
    if ($file === '.' || $file === '..') continue;
    $path = "uploads/$file";
    $type = is_dir($path) ? 'DIR' : 'FILE';
    $size = is_file($path) ? filesize($path) : '-';
    echo "$type  $file  $size\\n";
}

// Delete file and directory
if (file_exists('temp.txt')) {
    unlink('temp.txt');
}
// rmdir('empty_dir'); // only works on empty directories
?>`,
          language: 'php',
          tip: 'Use glob() for pattern-based file searching: glob("uploads/*.jpg") returns all JPG files.',
        },
      ],
    },
    {
      id: 'php-database',
      title: 'Database - MySQL & PDO',
      description:
        'Connect to MySQL using PDO, execute prepared statements, perform CRUD operations, handle transactions, and understand migration patterns.',
      completed: false,
      steps: [
        {
          emoji: '🔌',
          title: 'Step 1: PDO Connection Setup (5 minutes)',
          content:
            'PDO (PHP Data Objects) provides a consistent interface for multiple database drivers. Always set error mode to exceptions and disable emulated prepares.',
          code: `<?php
declare(strict_types=1);

// PDO Connection with proper options
$dsn = 'mysql:host=localhost;dbname=blog;charset=utf8mb4';
$pdo = new PDO($dsn, 'root', '', [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
]);

echo "Connected successfully!\\n";

// Reusable connection function
function getDB(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        $pdo = new PDO(
            'mysql:host=localhost;dbname=blog;charset=utf8mb4',
            'root', '',
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            ]
        );
    }
    return $pdo;
}
?>`,
          language: 'php',
          tip: 'Set ATTR_EMULATE_PREPARES to false so the database engine handles parameterization natively — more secure.',
        },
        {
          emoji: '🛡️',
          title: 'Step 2: Prepared Statements (5 minutes)',
          content:
            'Always use prepared statements with placeholders (? or :name) to prevent SQL injection. Never concatenate user input into queries.',
          code: `<?php
// Named placeholders
$stmt = $pdo->prepare('SELECT * FROM users WHERE email = :email');
$stmt->execute(['email' => $email]);
$user = $stmt->fetch();

// Positional placeholders
$stmt = $pdo->prepare('SELECT * FROM users WHERE age > ? AND role = ?');
$stmt->execute([18, 'admin']);
$users = $stmt->fetchAll();

// WRONG - SQL injection vulnerable!
// $sql = "SELECT * FROM users WHERE email = '$email'";

// Fetch modes
$stmt->fetch(PDO::FETCH_ASSOC);   // ['name' => 'Alice']
$stmt->fetch(PDO::FETCH_OBJ);     // object with ->name
$stmt->fetchColumn();              // single column value
?>`,
          language: 'php',
        },
        {
          emoji: '📝',
          title: 'Step 3: CRUD Operations (5 minutes)',
          content:
            'Create, Read, Update, Delete — the four basic database operations. Use lastInsertId() for auto-increment IDs and rowCount() for affected rows.',
          code: `<?php
// CREATE
$stmt = $pdo->prepare('INSERT INTO posts (title, body) VALUES (:title, :body)');
$stmt->execute(['title' => 'Hello PDO', 'body' => 'Using prepared statements']);
$postId = $pdo->lastInsertId();
echo "Created post #$postId\\n";

// READ
$stmt = $pdo->prepare('SELECT * FROM posts WHERE id = ?');
$stmt->execute([$postId]);
$post = $stmt->fetch();

// READ all
$stmt = $pdo->query('SELECT * FROM posts ORDER BY created_at DESC');
$allPosts = $stmt->fetchAll();

// UPDATE
$stmt = $pdo->prepare('UPDATE posts SET title = ? WHERE id = ?');
$stmt->execute(['Updated Title', $postId]);
echo "Updated {$stmt->rowCount()} rows\\n";

// DELETE
$stmt = $pdo->prepare('DELETE FROM posts WHERE id = ?');
$stmt->execute([$postId]);
?>`,
          language: 'php',
        },
        {
          emoji: '🔄',
          title: 'Step 4: Transactions (5 minutes)',
          content:
            'Transactions ensure atomicity — either all operations succeed or none do. Use beginTransaction(), commit(), and rollBack().',
          code: `<?php
// Transfer money between accounts - must be atomic
$pdo->beginTransaction();
try {
    $stmt = $pdo->prepare(
        'UPDATE accounts SET balance = balance - ? WHERE id = ?'
    );
    $stmt->execute([100, $fromId]);

    // Check if sender had enough balance
    $stmt = $pdo->prepare('SELECT balance FROM accounts WHERE id = ?');
    $stmt->execute([$fromId]);
    if ($stmt->fetchColumn() < 0) {
        throw new \\RuntimeException('Insufficient funds');
    }

    $stmt = $pdo->prepare(
        'UPDATE accounts SET balance = balance + ? WHERE id = ?'
    );
    $stmt->execute([100, $toId]);

    $pdo->commit();
    echo "Transfer successful!\\n";
} catch (\\Exception $e) {
    $pdo->rollBack();
    echo "Transfer failed: " . $e->getMessage() . "\\n";
}
?>`,
          language: 'php',
          tip: 'Always wrap related database operations in a transaction to maintain data consistency.',
        },
      ],
    },
    {
      id: 'php-sessions',
      title: 'Sessions & Cookies',
      description:
        'Manage user state with sessions and cookies, implement session security, flash messages, and remember-me functionality.',
      completed: false,
      steps: [
        {
          emoji: '🔑',
          title: 'Step 1: Session Basics (5 minutes)',
          content:
            'session_start() must be called before any output. $_SESSION is a superglobal array that persists data across page requests. Session data lives on the server; only the session ID is sent to the client.',
          code: `<?php
session_start();

// Store data in session
$_SESSION['user_id'] = 1;
$_SESSION['username'] = 'Alice';
$_SESSION['logged_in'] = true;

// Read session data
if ($_SESSION['logged_in'] ?? false) {
    echo "Welcome back, {$_SESSION['username']}!\\n";
}

// Remove specific session data
unset($_SESSION['username']);

// Check if session variable exists
if (isset($_SESSION['user_id'])) {
    echo "User ID: {$_SESSION['user_id']}\\n";
}
?>`,
          language: 'php',
          tip: 'session_start() must be called before ANY HTML output, even a blank line before <?php.',
        },
        {
          emoji: '🛡️',
          title: 'Step 2: Session Security (5 minutes)',
          content:
            'Regenerate session IDs on login to prevent session fixation attacks. Implement proper logout that destroys session data and cookies.',
          code: `<?php
session_start();

// Secure login function
function login(string $username, string $password): bool {
    // After verifying credentials...
    session_regenerate_id(true); // Prevent session fixation
    $_SESSION['user_id'] = 1;
    $_SESSION['username'] = $username;
    $_SESSION['logged_in'] = true;
    $_SESSION['ip'] = $_SERVER['REMOTE_ADDR'];
    $_SESSION['last_activity'] = time();
    return true;
}

// Secure logout
function logout(): void {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 3600, $params['path']);
    }
    session_destroy();
}

// Check session timeout (30 min inactivity)
function checkSession(): bool {
    if (isset($_SESSION['last_activity']) &&
        (time() - $_SESSION['last_activity'] > 1800)) {
        logout();
        return false;
    }
    $_SESSION['last_activity'] = time();
    return true;
}
?>`,
          language: 'php',
        },
        {
          emoji: '🍪',
          title: 'Step 3: Cookies and Remember Me (5 minutes)',
          content:
            'setcookie() creates cookies with optional expiry, path, domain, secure, and httponly flags. Always use secure flags in production.',
          code: `<?php
// Set a cookie with secure flags
setcookie('theme', 'dark', [
    'expires' => time() + 86400 * 30, // 30 days
    'path' => '/',
    'secure' => true,     // HTTPS only
    'httponly' => true,    // No JavaScript access
    'samesite' => 'Strict', // CSRF protection
]);

// Read a cookie
$theme = $_COOKIE['theme'] ?? 'light';
echo "Theme: $theme\\n";

// Remember-me token (secure implementation)
$token = bin2hex(random_bytes(32));
// Store hash in database, raw token in cookie
setcookie('remember_token', $token, [
    'expires' => time() + 86400 * 30,
    'path' => '/',
    'secure' => true,
    'httponly' => true,
    'samesite' => 'Strict',
]);

// Delete a cookie
setcookie('theme', '', time() - 3600, '/');
?>`,
          language: 'php',
        },
        {
          emoji: '💬',
          title: 'Step 4: Flash Messages (3 minutes)',
          content:
            'Flash messages are stored in $_SESSION and cleared after being displayed once. Useful for showing success/error messages after form submissions and redirects.',
          code: `<?php
session_start();

// Set flash message
function setFlash(string $key, string $message): void {
    $_SESSION['flash'][$key] = $message;
}

// Get and clear flash message
function getFlash(string $key): ?string {
    $msg = $_SESSION['flash'][$key] ?? null;
    unset($_SESSION['flash'][$key]);
    return $msg;
}

// Usage in controller
setFlash('success', 'Post created successfully!');
header('Location: /posts');
exit;

// Usage in template/view
$success = getFlash('success');
if ($success) {
    echo "<div class='alert alert-success'>$success</div>";
}
?>`,
          language: 'php',
          tip: 'Flash messages are perfect for PRG (Post/Redirect/Get) pattern to prevent form resubmission.',
        },
      ],
    },
    {
      id: 'php-errors',
      title: 'Error Handling & Debugging',
      description:
        'Handle errors and exceptions with try/catch, custom exception classes, error reporting levels, logging, and Xdebug.',
      completed: false,
      steps: [
        {
          emoji: '⚠️',
          title: 'Step 1: Try/Catch and Exception Handling (5 minutes)',
          content:
            'try/catch/finally handles exceptions. catch can specify multiple exception types with |. The Throwable interface is the base for all errors and exceptions.',
          code: `<?php
declare(strict_types=1);

// Basic try/catch/finally
try {
    $result = 10 / 0;
} catch (\\DivisionByZeroError $e) {
    echo "Cannot divide by zero\\n";
} catch (\\TypeError | \\ValueError $e) {
    echo "Type or value error: " . $e->getMessage() . "\\n";
} finally {
    echo "This always runs\\n";
}

// Catching any throwable
try {
    // risky operation
    throw new \\RuntimeException('Something went wrong');
} catch (\\Throwable $e) {
    echo "Error: " . $e->getMessage() . "\\n";
    echo "File: " . $e->getFile() . ":" . $e->getLine() . "\\n";
}
?>`,
          language: 'php',
        },
        {
          emoji: '🏗️',
          title: 'Step 2: Custom Exception Classes (5 minutes)',
          content:
            'Create domain-specific exception classes by extending \\Exception or \\RuntimeException. This allows catching specific error types in your application.',
          code: `<?php
declare(strict_types=1);

class AppException extends \\RuntimeException {}

class ValidationException extends AppException {
    public function __construct(
        private array $errors,
        string $message = 'Validation failed',
    ) {
        parent::__construct($message);
    }

    public function getErrors(): array {
        return $this->errors;
    }
}

class NotFoundException extends AppException {}

// Usage
function validateAge(mixed $age): int {
    if (!is_numeric($age)) {
        throw new ValidationException(['age' => 'Must be a number']);
    }
    $age = (int) $age;
    if ($age < 0 || $age > 150) {
        throw new ValidationException(['age' => 'Must be between 0 and 150']);
    }
    return $age;
}

try {
    $age = validateAge('abc');
} catch (ValidationException $e) {
    echo "Errors: " . implode(', ', $e->getErrors()) . "\\n";
} catch (AppException $e) {
    echo "App error: " . $e->getMessage() . "\\n";
}
?>`,
          language: 'php',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Error Reporting and Global Handlers (5 minutes)',
          content:
            'error_reporting(E_ALL) enables all errors. set_error_handler() converts legacy errors to exceptions. set_exception_handler() catches uncaught exceptions globally.',
          code: `<?php
// Enable all errors during development
error_reporting(E_ALL);
ini_set('display_errors', '1');

// Convert PHP errors to exceptions
set_error_handler(function (int $severity, string $msg, string $file, int $line) {
    throw new \\ErrorException($msg, 0, $severity, $file, $line);
});

// Global exception handler (last resort)
set_exception_handler(function (\\Throwable $e) {
    error_log("[" . date('Y-m-d H:i:s') . "] " .
        $e->getMessage() . " in " . $e->getFile() . ":" . $e->getLine());

    // Show generic error in production
    http_response_code(500);
    echo json_encode(['error' => 'Internal Server Error']);
});

// Logging
error_log("Something happened"); // writes to PHP error log
error_log("Custom log", 3, "app.log"); // write to custom file
?>`,
          language: 'php',
          tip: 'In production, set display_errors = Off and log_errors = On in php.ini.',
        },
        {
          emoji: '🐛',
          title: 'Step 4: Debugging Tools (3 minutes)',
          content:
            'var_dump() shows type and value; print_r() shows human-readable output. Xdebug provides step debugging, stack traces, and profiling.',
          code: `<?php
$data = ['name' => 'Alice', 'scores' => [90, 85, 92]];

// var_dump - shows types
var_dump($data);
// array(2) { ["name"]=> string(5) "Alice" ["scores"]=> array(3) {...} }

// print_r - human readable
print_r($data);
// Array ( [name] => Alice [scores] => Array ( [0] => 90 ... ) )

// Debug with output buffering
ob_start();
var_dump($data);
$output = ob_get_clean();
error_log($output);

// Xdebug - install and configure in php.ini:
// zend_extension=xdebug
// xdebug.mode=debug
// xdebug.start_with_request=yes
// Then use VS Code with PHP Debug extension
?>`,
          language: 'php',
          tip: 'Install Xdebug and use it with VS Code\'s PHP Debug extension for step-through debugging.',
        },
      ],
    },
    {
      id: 'php-frameworks',
      title: 'PHP Frameworks - Laravel',
      description:
        'Get started with Laravel: installation via Composer, Artisan CLI, routing, Blade templates, Eloquent ORM, middleware, migrations, and validation.',
      completed: false,
      steps: [
        {
          emoji: '🚀',
          title: 'Step 1: Laravel Installation and Artisan CLI (5 minutes)',
          content:
            'Laravel is installed via Composer. The Artisan CLI provides commands for code generation, migrations, and server management.',
          code: `# Install Laravel
composer create-project laravel/laravel myapp
cd myapp

# Start development server
php artisan serve

# Artisan code generation
php artisan make:model Post -mcr    # Model + migration + controller (resource)
php artisan make:middleware AuthCheck # Create middleware
php artisan make:request StorePost   # Form request validation

# Database commands
php artisan migrate                  # Run migrations
php artisan migrate:rollback         # Rollback last migration
php artisan db:seed                  # Run database seeders

# Useful commands
php artisan route:list               # List all routes
php artisan tinker                   # Interactive REPL
php artisan cache:clear              # Clear application cache`,
          language: 'bash',
        },
        {
          emoji: '🛤️',
          title: 'Step 2: Routing and Controllers (5 minutes)',
          content:
            'Routes are defined in routes/web.php (web) and routes/api.php (API). Resource routes generate all CRUD routes automatically.',
          code: `<?php
// routes/web.php
use App\\Http\\Controllers\\PostController;

Route::get('/posts', [PostController::class, 'index'])->name('posts.index');
Route::get('/posts/{post}', [PostController::class, 'show'])->name('posts.show');
Route::post('/posts', [PostController::class, 'store'])->middleware('auth');

// Resource routes (generates all 7 CRUD routes)
Route::resource('posts', PostController::class);

// API routes with prefix
Route::prefix('api/v1')->group(function () {
    Route::apiResource('posts', PostController::class);
});

// app/Http/Controllers/PostController.php
class PostController extends Controller {
    public function index() {
        $posts = Post::with('user')->latest()->paginate(10);
        return view('posts.index', compact('posts'));
    }

    public function store(Request $request) {
        $validated = $request->validate([
            'title' => 'required|max:255',
            'body' => 'required',
        ]);
        $request->user()->posts()->create($validated);
        return redirect()->route('posts.index')
            ->with('success', 'Post created!');
    }
}
?>`,
          language: 'php',
        },
        {
          emoji: '🗄️',
          title: 'Step 3: Eloquent ORM and Migrations (5 minutes)',
          content:
            'Eloquent maps database tables to model classes. Migrations define schema changes in PHP code. Relationships are defined as methods on the model.',
          code: `<?php
// Migration: database/migrations/create_posts_table.php
Schema::create('posts', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->constrained()->onDelete('cascade');
    $table->string('title');
    $table->text('body');
    $table->boolean('published')->default(false);
    $table->timestamps();
});

// Model: app/Models/Post.php
class Post extends Model {
    protected $fillable = ['title', 'body', 'user_id'];

    public function user(): BelongsTo {
        return $this->belongsTo(User::class);
    }

    public function comments(): HasMany {
        return $this->hasMany(Comment::class);
    }
}

// Eloquent queries
Post::all();
Post::find(1);
Post::where('published', true)->orderBy('created_at', 'desc')->get();
Post::with(['user', 'comments'])->paginate(15);
Post::create(['title' => 'Hello', 'body' => 'World', 'user_id' => 1]);
?>`,
          language: 'php',
        },
        {
          emoji: '🎨',
          title: 'Step 4: Blade Templates and Middleware (5 minutes)',
          content:
            'Blade is the template engine using {{ $var }} for escaped output and @directives for logic. Middleware filters HTTP requests for authentication, CORS, etc.',
          code: `{{-- resources/views/posts/index.blade.php --}}
@extends('layouts.app')

@section('content')
    <h1>Posts</h1>

    @foreach($posts as $post)
        <article>
            <h2>{{ $post->title }}</h2>
            <p>By {{ $post->user->name }}</p>
            @if($post->published)
                <span class="badge">Published</span>
            @endif
        </article>
    @empty
        <p>No posts found.</p>
    @endforeach

    {{ $posts->links() }} {{-- Pagination --}}
@endsection

{{-- Middleware: app/Http/Middleware/EnsureAdmin.php --}}
<?php
class EnsureAdmin {
    public function handle(Request $request, Closure $next) {
        if (!$request->user()?->is_admin) {
            abort(403, 'Unauthorized');
        }
        return $next($request);
    }
}
?>`,
          language: 'php',
          tip: 'Use {{ }} for escaped output (XSS safe) and {!! !!} only when you explicitly need raw HTML.',
        },
      ],
    },
    {
      id: 'php-api',
      title: 'REST APIs with PHP',
      description:
        'Build REST APIs with proper routing, JSON responses, HTTP status codes, authentication (API keys, JWT), CORS handling, and framework options.',
      completed: false,
      steps: [
        {
          emoji: '🌐',
          title: 'Step 1: Basic API Structure (5 minutes)',
          content:
            'Set Content-Type: application/json for all API responses. Use appropriate HTTP status codes: 200 OK, 201 Created, 400 Bad Request, 404 Not Found.',
          code: `<?php
declare(strict_types=1);

// Set API headers
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle CORS preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Helper functions
function jsonResponse(mixed $data, int $status = 200): never {
    http_response_code($status);
    echo json_encode(['data' => $data]);
    exit;
}

function errorResponse(string $message, int $status = 400): never {
    http_response_code($status);
    echo json_encode(['error' => $message]);
    exit;
}

function getJsonBody(): array {
    return json_decode(file_get_contents('php://input'), true) ?? [];
}
?>`,
          language: 'php',
        },
        {
          emoji: '🛤️',
          title: 'Step 2: API Routing and CRUD (5 minutes)',
          content:
            'Build a simple router that maps HTTP methods and paths to handler functions. Return proper status codes for each operation.',
          code: `<?php
$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Simple route matching
match(true) {
    $method === 'GET' && $path === '/api/posts'
        => jsonResponse(getAllPosts()),

    $method === 'GET' && preg_match('#/api/posts/(\\d+)#', $path, $m)
        => jsonResponse(getPost((int)$m[1])),

    $method === 'POST' && $path === '/api/posts'
        => jsonResponse(createPost(getJsonBody()), 201),

    $method === 'PUT' && preg_match('#/api/posts/(\\d+)#', $path, $m)
        => jsonResponse(updatePost((int)$m[1], getJsonBody())),

    $method === 'DELETE' && preg_match('#/api/posts/(\\d+)#', $path, $m)
        => jsonResponse(['deleted' => (int)$m[1]]),

    default => errorResponse('Not Found', 404),
};
?>`,
          language: 'php',
        },
        {
          emoji: '🔐',
          title: 'Step 3: API Authentication with JWT (5 minutes)',
          content:
            'JWT tokens are stateless authentication tokens signed with a secret key. Send the token in the Authorization: Bearer header.',
          code: `<?php
// Using firebase/php-jwt package
// composer require firebase/php-jwt

use Firebase\\JWT\\JWT;
use Firebase\\JWT\\Key;

$secretKey = 'your-secret-key-here';

// Generate JWT token on login
function generateToken(int $userId): string {
    global $secretKey;
    $payload = [
        'sub' => $userId,
        'iat' => time(),
        'exp' => time() + 3600, // 1 hour
    ];
    return JWT::encode($payload, $secretKey, 'HS256');
}

// Verify JWT token from request
function authenticateRequest(): int {
    global $secretKey;
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (!preg_match('/Bearer\\s+(\\S+)/', $header, $matches)) {
        errorResponse('No token provided', 401);
    }
    try {
        $decoded = JWT::decode($matches[1], new Key($secretKey, 'HS256'));
        return $decoded->sub;
    } catch (\\Exception $e) {
        errorResponse('Invalid token', 401);
    }
}

// Protected endpoint
$userId = authenticateRequest();
jsonResponse(['user_id' => $userId, 'message' => 'Authenticated!']);
?>`,
          language: 'php',
          tip: 'For production APIs, consider using Laravel Sanctum or Passport for robust authentication.',
        },
        {
          emoji: '🏗️',
          title: 'Step 4: Laravel API Resources (5 minutes)',
          content:
            'Laravel provides API Resources to transform Eloquent models into structured JSON responses with pagination and relationships.',
          code: `<?php
// Laravel API Resource: app/Http/Resources/PostResource.php
namespace App\\Http\\Resources;

use Illuminate\\Http\\Resources\\Json\\JsonResource;

class PostResource extends JsonResource {
    public function toArray($request): array {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'body' => $this->body,
            'author' => $this->whenLoaded('user', fn() => [
                'id' => $this->user->id,
                'name' => $this->user->name,
            ]),
            'created_at' => $this->created_at->toISOString(),
        ];
    }
}

// API Controller
class ApiPostController extends Controller {
    public function index() {
        $posts = Post::with('user')->paginate(15);
        return PostResource::collection($posts);
    }

    public function show(Post $post) {
        return new PostResource($post->load('user'));
    }
}

// routes/api.php
Route::apiResource('posts', ApiPostController::class);
// Rate limiting
Route::middleware('throttle:60,1')->group(function () {
    Route::apiResource('posts', ApiPostController::class);
});
?>`,
          language: 'php',
        },
      ],
    },
    {
      id: 'php-security',
      title: 'Security Best Practices',
      description:
        'Protect your PHP applications from SQL injection, XSS, CSRF, and other vulnerabilities with proper input handling and password security.',
      completed: false,
      steps: [
        {
          emoji: '🔒',
          title: 'Step 1: Password Hashing (5 minutes)',
          content:
            'Use password_hash() with PASSWORD_DEFAULT (bcrypt) for hashing. Always use password_verify() to check passwords. Never store passwords in plain text or use MD5/SHA.',
          code: `<?php
declare(strict_types=1);

// Hash a password
$password = 'user_password_123';
$hash = password_hash($password, PASSWORD_DEFAULT);
echo "Hash: $hash\\n";

// Verify a password
if (password_verify($password, $hash)) {
    echo "Password is correct\\n";
}

// Check if hash needs rehashing (when algorithm is updated)
if (password_needs_rehash($hash, PASSWORD_DEFAULT)) {
    $hash = password_hash($password, PASSWORD_DEFAULT);
    // Update hash in database
}

// WRONG approaches - NEVER do these:
// md5($password)        - Fast, reversible with rainbow tables
// sha1($password)       - Same problem as md5
// base64_encode($pass)  - Encoding, not hashing!
?>`,
          language: 'php',
          tip: 'PASSWORD_DEFAULT currently uses bcrypt but may change in future PHP versions — that is intentional and safe.',
        },
        {
          emoji: '🛡️',
          title: 'Step 2: Preventing SQL Injection (5 minutes)',
          content:
            'Use PDO prepared statements with bound parameters. The database driver handles escaping automatically. Never concatenate user input into SQL.',
          code: `<?php
// VULNERABLE - SQL injection possible!
// $sql = "SELECT * FROM users WHERE email = '$email'";

// SAFE - Prepared statement with named placeholders
function findUser(PDO $pdo, string $email): ?array {
    $stmt = $pdo->prepare('SELECT * FROM users WHERE email = :email');
    $stmt->execute(['email' => $email]);
    return $stmt->fetch() ?: null;
}

// SAFE - Prepared statement with positional placeholders
function searchUsers(PDO $pdo, string $name, int $minAge): array {
    $stmt = $pdo->prepare(
        'SELECT * FROM users WHERE name LIKE ? AND age >= ?'
    );
    $stmt->execute(["%$name%", $minAge]);
    return $stmt->fetchAll();
}
?>`,
          language: 'php',
        },
        {
          emoji: '🧹',
          title: 'Step 3: Preventing XSS (5 minutes)',
          content:
            'htmlspecialchars() prevents XSS by encoding HTML entities. Use Content-Security-Policy headers for an additional layer of defense.',
          code: `<?php
// XSS prevention - escape all user output
function safeOutput(string $input): string {
    return htmlspecialchars($input, ENT_QUOTES | ENT_HTML5, 'UTF-8');
}

// In templates
echo '<p>Name: ' . safeOutput($userInput) . '</p>';

// Content-Security-Policy header
header("Content-Security-Policy: default-src 'self'; script-src 'self'");

// Validate and sanitize input
$name = filter_input(INPUT_POST, 'name', FILTER_SANITIZE_SPECIAL_CHARS);
$email = filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL);
$url = filter_var($input, FILTER_VALIDATE_URL);

// In Laravel Blade, {{ }} auto-escapes
// {{ $user->name }}  - SAFE (escaped)
// {!! $html !!}      - DANGEROUS (raw output)
?>`,
          language: 'php',
        },
        {
          emoji: '🔐',
          title: 'Step 4: CSRF and Secure Cookie Settings (5 minutes)',
          content:
            'Generate CSRF tokens with random_bytes(), verify with hash_equals(). Set cookie flags: Secure (HTTPS), HttpOnly (no JS), SameSite (CSRF protection).',
          code: `<?php
// CSRF token functions
function generateCsrfToken(): string {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function verifyCsrfToken(string $token): bool {
    return hash_equals($_SESSION['csrf_token'] ?? '', $token);
}

// Secure session configuration
ini_set('session.cookie_httponly', '1');
ini_set('session.cookie_secure', '1');
ini_set('session.cookie_samesite', 'Strict');
ini_set('session.use_strict_mode', '1');

// Security headers
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');
header('Referrer-Policy: strict-origin-when-cross-origin');
header("Content-Security-Policy: default-src 'self'");
?>`,
          language: 'php',
          tip: 'Use HTTPS in production and set all cookie security flags — it is the baseline for secure web apps.',
        },
      ],
    },
    {
      id: 'php-project',
      title: 'Mini Project: Blog with CRUD',
      description:
        'Build a complete blog application with PHP and MySQL featuring a database schema, PDO connection, list/create/edit/delete posts, authentication, routing, and templates.',
      completed: false,
      steps: [
        {
          emoji: '🗄️',
          title: 'Step 1: Database Schema (5 minutes)',
          content:
            'Design a normalized database schema with users and posts tables. Create the tables using SQL with proper data types, foreign keys, and indexes.',
          code: `-- Create database and tables
CREATE DATABASE IF NOT EXISTS blog CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE blog;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    body TEXT NOT NULL,
    published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_published (published),
    INDEX idx_created (created_at)
);`,
          language: 'sql',
        },
        {
          emoji: '🔌',
          title: 'Step 2: Database Connection and CRUD Functions (10 minutes)',
          content:
            'Create a reusable PDO connection and implement all CRUD functions with prepared statements for security.',
          code: `<?php
declare(strict_types=1);

// Database connection singleton
function getDB(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        $pdo = new PDO('mysql:host=localhost;dbname=blog;charset=utf8mb4', 'root', '', [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
    }
    return $pdo;
}

// CRUD functions
function getAllPosts(): array {
    return getDB()->query(
        'SELECT p.*, u.username FROM posts p
         JOIN users u ON p.user_id = u.id
         ORDER BY p.created_at DESC'
    )->fetchAll();
}

function getPost(int $id): ?array {
    $stmt = getDB()->prepare('SELECT p.*, u.username FROM posts p JOIN users u ON p.user_id = u.id WHERE p.id = ?');
    $stmt->execute([$id]);
    return $stmt->fetch() ?: null;
}

function createPost(string $title, string $body, int $userId): int {
    $stmt = getDB()->prepare('INSERT INTO posts (title, body, user_id) VALUES (?, ?, ?)');
    $stmt->execute([$title, $body, $userId]);
    return (int) getDB()->lastInsertId();
}

function updatePost(int $id, string $title, string $body): bool {
    $stmt = getDB()->prepare('UPDATE posts SET title = ?, body = ? WHERE id = ?');
    return $stmt->execute([$title, $body, $id]);
}

function deletePost(int $id): bool {
    $stmt = getDB()->prepare('DELETE FROM posts WHERE id = ?');
    return $stmt->execute([$id]);
}
?>`,
          language: 'php',
        },
        {
          emoji: '🔑',
          title: 'Step 3: Authentication (10 minutes)',
          content:
            'Implement user registration and login with password_hash/password_verify. Protect routes with session-based authentication checks.',
          code: `<?php
session_start();

function registerUser(string $username, string $email, string $password): int {
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = getDB()->prepare('INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)');
    $stmt->execute([$username, $email, $hash]);
    return (int) getDB()->lastInsertId();
}

function loginUser(string $email, string $password): bool {
    $stmt = getDB()->prepare('SELECT * FROM users WHERE email = ?');
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if ($user && password_verify($password, $user['password_hash'])) {
        session_regenerate_id(true);
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['username'] = $user['username'];
        return true;
    }
    return false;
}

function requireAuth(): void {
    if (empty($_SESSION['user_id'])) {
        header('Location: /login');
        exit;
    }
}

function currentUserId(): ?int {
    return $_SESSION['user_id'] ?? null;
}
?>`,
          language: 'php',
        },
        {
          emoji: '🛤️',
          title: 'Step 4: Router and Request Handling (10 minutes)',
          content:
            'Build a simple router that maps URLs to handler functions. Implement form validation, CSRF protection, and flash messages.',
          code: `<?php
// index.php - Simple router
declare(strict_types=1);
session_start();
require_once 'db.php';
require_once 'auth.php';

$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// CSRF token
if (empty($_SESSION['csrf'])) {
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
}

match(true) {
    $path === '/' || $path === '/posts'
        => listPosts(),
    $method === 'GET' && $path === '/posts/create'
        => (function() { requireAuth(); showCreateForm(); })(),
    $method === 'POST' && $path === '/posts'
        => (function() { requireAuth(); handleCreatePost(); })(),
    $method === 'POST' && preg_match('#/posts/(\\d+)/delete#', $path, $m)
        => (function() use ($m) { requireAuth(); handleDeletePost((int)$m[1]); })(),
    $path === '/login' && $method === 'GET'
        => showLoginForm(),
    $path === '/login' && $method === 'POST'
        => handleLogin(),
    $path === '/logout'
        => handleLogout(),
    default => http_response_code(404) && print('Not Found'),
};

function handleCreatePost(): void {
    if (!hash_equals($_SESSION['csrf'], $_POST['csrf'] ?? '')) {
        die('Invalid CSRF token');
    }
    $title = trim(filter_input(INPUT_POST, 'title', FILTER_SANITIZE_SPECIAL_CHARS));
    $body = trim($_POST['body'] ?? '');
    if (empty($title) || empty($body)) {
        $_SESSION['flash'] = 'Title and body are required';
        header('Location: /posts/create');
        exit;
    }
    createPost($title, $body, currentUserId());
    $_SESSION['flash'] = 'Post created!';
    header('Location: /posts');
    exit;
}
?>`,
          language: 'php',
          tip: 'This project structure works for learning. For production apps, use Laravel or Symfony with proper MVC architecture.',
        },
      ],
    },
  ],
  videos: [
    {
      id: 'php-v1',
      title: 'PHP Tutorial in Hindi (Complete Course)',
      youtubeId: 'yraborFgr58',
      duration: '10:42:00',
      channel: 'CodeWithHarry',
    },
    {
      id: 'php-v2',
      title: 'PHP Full Course for Beginners in Hindi',
      youtubeId: 'KGzlGe_NFOE',
      duration: '6:30:00',
      channel: 'Yahoo Baba',
    },
    {
      id: 'php-v3',
      title: 'PHP Tutorial for Beginners in Hindi',
      youtubeId: 'xkDBPS68STk',
      duration: '3:15:00',
      channel: 'Thapa Technical',
    },
    {
      id: 'php-v4',
      title: 'PHP with MySQL Complete Tutorial Hindi',
      youtubeId: 'swCPKBmMQ3E',
      duration: '8:20:00',
      channel: 'WsCube Tech',
    },
    {
      id: 'php-v5',
      title: 'Laravel Tutorial in Hindi',
      youtubeId: 'EhLuXvBH8z4',
      duration: '5:45:00',
      channel: 'Geeky Shows',
    },
  ],
  notes: [
    {
      id: 'php-n1',
      title: 'PHP Syntax Cheatsheet',
      category: 'cheatsheet',
      content: `# PHP Syntax Cheatsheet

## Variables & Types
\`\`\`php
$name = "Alice";        // string
$age = 30;              // int
$price = 9.99;          // float
$active = true;         // bool
$items = [1, 2, 3];    // array
$nothing = null;        // null

// Type checking
gettype($name);         // "string"
is_string($name);       // true
isset($name);           // true
empty($nothing);        // true
\`\`\`

## Strings
\`\`\`php
// Interpolation (double quotes only)
echo "Hello $name";
echo "Age: {$age}";

// Concatenation
echo 'Hello ' . $name;

// Heredoc
$html = <<<HTML
<div>$name</div>
HTML;

// Common functions
strlen($name);           // 5
strtolower('HELLO');     // "hello"
strtoupper('hello');     // "HELLO"
trim('  hi  ');          // "hi"
str_replace('a', 'b', 'abc'); // "bbc"
substr('Hello', 0, 3);  // "Hel"
strpos('Hello', 'lo');   // 3
\`\`\`

## Control Flow
\`\`\`php
// Ternary
$status = $age >= 18 ? 'adult' : 'minor';

// Null coalescing
$user = $_GET['user'] ?? 'guest';

// Null safe operator (PHP 8+)
$country = $user?->address?->country;

// Match expression (PHP 8+)
$result = match($code) {
    200 => 'OK',
    404 => 'Not Found',
    default => 'Unknown',
};

// Spaceship operator
usort($arr, fn($a, $b) => $a <=> $b);
\`\`\`

## Functions
\`\`\`php
// Typed function
function add(int $a, int $b): int {
    return $a + $b;
}

// Arrow function
$double = fn(int $n): int => $n * 2;

// Nullable return type
function find(int $id): ?User {
    return User::find($id);
}

// Union types (PHP 8+)
function format(int|float $num): string {
    return number_format($num, 2);
}
\`\`\``,
    },
    {
      id: 'php-n2',
      title: 'Array Functions Reference',
      category: 'reference',
      content: `# PHP Array Functions Reference

## Creating Arrays
\`\`\`php
// Indexed
$fruits = ['apple', 'banana', 'cherry'];

// Associative
$user = ['name' => 'Alice', 'age' => 30];

// Range
$nums = range(1, 10);     // [1, 2, ..., 10]
$chars = range('a', 'z'); // ['a', 'b', ..., 'z']

// Fill
$zeros = array_fill(0, 5, 0); // [0, 0, 0, 0, 0]
\`\`\`

## Transforming
\`\`\`php
// Map: apply callback to each element
$doubled = array_map(fn($n) => $n * 2, [1, 2, 3]); // [2, 4, 6]

// Filter: keep elements matching condition
$evens = array_filter([1, 2, 3, 4], fn($n) => $n % 2 === 0); // [2, 4]

// Reduce: fold to single value
$sum = array_reduce([1, 2, 3], fn($carry, $n) => $carry + $n, 0); // 6

// Column: extract single column from 2D array
$names = array_column($users, 'name');

// Combine: create assoc array from keys + values
$assoc = array_combine(['a', 'b'], [1, 2]); // ['a' => 1, 'b' => 2]
\`\`\`

## Sorting
\`\`\`php
sort($arr);        // Sort values ascending (re-indexes)
rsort($arr);       // Sort values descending
asort($arr);       // Sort values, preserve keys
arsort($arr);      // Sort values desc, preserve keys
ksort($arr);       // Sort by keys ascending
krsort($arr);      // Sort by keys descending
usort($arr, fn($a, $b) => $a <=> $b); // Custom sort
\`\`\`

## Searching & Checking
\`\`\`php
in_array('apple', $fruits);          // true
array_search('banana', $fruits);     // 1 (index)
array_key_exists('name', $user);     // true
array_keys($user);                   // ['name', 'age']
array_values($user);                 // ['Alice', 30]
count($fruits);                      // 3
\`\`\`

## Merging & Slicing
\`\`\`php
array_merge($arr1, $arr2);           // Merge arrays
array_slice($arr, 1, 2);             // Extract portion
array_splice($arr, 1, 1, ['new']);   // Remove/replace portion
array_unique($arr);                  // Remove duplicates
array_flip($arr);                    // Swap keys and values
array_chunk($arr, 2);                // Split into chunks
\`\`\`

## Stack/Queue Operations
\`\`\`php
array_push($arr, 'item');   // Add to end
array_pop($arr);             // Remove from end
array_unshift($arr, 'item');// Add to beginning
array_shift($arr);           // Remove from beginning
\`\`\``,
    },
    {
      id: 'php-n3',
      title: 'PDO Database Guide',
      category: 'guide',
      content: `# PDO Database Guide

## Connection
\`\`\`php
$dsn = 'mysql:host=localhost;dbname=myapp;charset=utf8mb4';
$pdo = new PDO($dsn, 'username', 'password', [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
]);
\`\`\`

## Prepared Statements
\`\`\`php
// Named placeholders
$stmt = $pdo->prepare('SELECT * FROM users WHERE email = :email');
$stmt->execute(['email' => $email]);
$user = $stmt->fetch();

// Positional placeholders
$stmt = $pdo->prepare('SELECT * FROM users WHERE age > ? AND role = ?');
$stmt->execute([18, 'admin']);
$users = $stmt->fetchAll();
\`\`\`

## CRUD Operations
\`\`\`php
// CREATE
$stmt = $pdo->prepare('INSERT INTO users (name, email) VALUES (:name, :email)');
$stmt->execute(['name' => 'Alice', 'email' => 'alice@test.com']);
$id = $pdo->lastInsertId();

// READ
$stmt = $pdo->prepare('SELECT * FROM users WHERE id = ?');
$stmt->execute([$id]);
$user = $stmt->fetch(); // single row
$all = $stmt->fetchAll(); // all rows

// UPDATE
$stmt = $pdo->prepare('UPDATE users SET name = ? WHERE id = ?');
$stmt->execute(['Bob', $id]);
$affected = $stmt->rowCount();

// DELETE
$stmt = $pdo->prepare('DELETE FROM users WHERE id = ?');
$stmt->execute([$id]);
\`\`\`

## Transactions
\`\`\`php
$pdo->beginTransaction();
try {
    $pdo->prepare('UPDATE accounts SET balance = balance - ? WHERE id = ?')
        ->execute([100, $fromId]);
    $pdo->prepare('UPDATE accounts SET balance = balance + ? WHERE id = ?')
        ->execute([100, $toId]);
    $pdo->commit();
} catch (PDOException $e) {
    $pdo->rollBack();
    throw $e;
}
\`\`\`

## Fetch Modes
\`\`\`php
$stmt->fetch(PDO::FETCH_ASSOC);   // ['name' => 'Alice']
$stmt->fetch(PDO::FETCH_OBJ);     // object with ->name
$stmt->fetch(PDO::FETCH_NUM);     // [0 => 'Alice']
$stmt->fetchAll(PDO::FETCH_CLASS, User::class); // array of User objects
$stmt->fetchColumn();              // single column value
\`\`\``,
    },
    {
      id: 'php-n4',
      title: 'PHP 8 New Features',
      category: 'reference',
      content: `# PHP 8+ New Features

## Named Arguments (8.0)
\`\`\`php
// Pass arguments by name in any order
str_contains(haystack: 'Hello World', needle: 'World');
htmlspecialchars(string: $input, encoding: 'UTF-8');
\`\`\`

## Match Expression (8.0)
\`\`\`php
$result = match($status) {
    'active', 'verified' => 'Access granted',
    'pending' => 'Awaiting approval',
    'banned' => throw new AccessDenied(),
    default => 'Unknown status',
};
\`\`\`

## Constructor Promotion (8.0)
\`\`\`php
// Before
class User {
    public string $name;
    public function __construct(string $name) {
        $this->name = $name;
    }
}

// After - constructor promotion
class User {
    public function __construct(
        public string $name,
        public string $email,
        public int $age = 0,
    ) {}
}
\`\`\`

## Union Types (8.0)
\`\`\`php
function process(int|float $number): int|float {
    return $number * 2;
}
\`\`\`

## Nullsafe Operator (8.0)
\`\`\`php
// Before
$country = null;
if ($user !== null && $user->address !== null) {
    $country = $user->address->country;
}

// After
$country = $user?->address?->country;
\`\`\`

## Enums (8.1)
\`\`\`php
enum Status: string {
    case Active = 'active';
    case Inactive = 'inactive';
    case Pending = 'pending';

    public function label(): string {
        return match($this) {
            self::Active => 'Active User',
            self::Inactive => 'Inactive User',
            self::Pending => 'Pending Approval',
        };
    }
}
$s = Status::Active;
echo $s->value;  // "active"
echo $s->label(); // "Active User"
\`\`\`

## Readonly Properties (8.1)
\`\`\`php
class Product {
    public function __construct(
        public readonly string $name,
        public readonly float $price,
    ) {}
}
$p = new Product('Widget', 9.99);
// $p->name = 'Other'; // Error: Cannot modify readonly property
\`\`\`

## Fibers (8.1)
\`\`\`php
$fiber = new Fiber(function (): void {
    $value = Fiber::suspend('paused');
    echo "Resumed with: $value";
});
$result = $fiber->start();   // "paused"
$fiber->resume('hello');      // "Resumed with: hello"
\`\`\`

## Intersection Types (8.1)
\`\`\`php
function process(Countable&Iterator $collection): void {
    // $collection must implement BOTH interfaces
}
\`\`\`

## Readonly Classes (8.2)
\`\`\`php
readonly class Point {
    public function __construct(
        public float $x,
        public float $y,
    ) {}
}
\`\`\``,
    },
    {
      id: 'php-n5',
      title: 'Laravel Quick Reference',
      category: 'reference',
      content: `# Laravel Quick Reference

## Artisan CLI
\`\`\`bash
php artisan serve                    # Start dev server
php artisan make:model Post -mcr     # Model + migration + controller (resource)
php artisan make:middleware AuthCheck # Create middleware
php artisan migrate                  # Run migrations
php artisan migrate:rollback         # Rollback last migration
php artisan db:seed                  # Run database seeders
php artisan route:list               # List all routes
php artisan tinker                   # Interactive REPL
\`\`\`

## Routing
\`\`\`php
// routes/web.php
Route::get('/posts', [PostController::class, 'index'])->name('posts.index');
Route::get('/posts/{post}', [PostController::class, 'show'])->name('posts.show');
Route::post('/posts', [PostController::class, 'store'])->middleware('auth');

// Resource routes (all CRUD routes)
Route::resource('posts', PostController::class);

// API routes with prefix
Route::prefix('api/v1')->group(function () {
    Route::apiResource('posts', Api\\PostController::class);
});
\`\`\`

## Eloquent ORM
\`\`\`php
// Queries
Post::all();
Post::find(1);
Post::where('published', true)->orderBy('created_at', 'desc')->get();
Post::where('views', '>', 100)->paginate(15);
Post::firstOrFail(); // throws 404 if not found

// Create
Post::create(['title' => 'Hello', 'body' => 'World']);

// Update
$post = Post::find(1);
$post->update(['title' => 'Updated']);

// Delete
$post->delete();
Post::destroy([1, 2, 3]);

// Relationships
class Post extends Model {
    public function user(): BelongsTo {
        return $this->belongsTo(User::class);
    }
    public function comments(): HasMany {
        return $this->hasMany(Comment::class);
    }
    public function tags(): BelongsToMany {
        return $this->belongsToMany(Tag::class);
    }
}

// Eager loading
Post::with(['user', 'comments'])->get();
\`\`\`

## Blade Templates
\`\`\`php
{{-- Output (escaped) --}}
{{ $user->name }}

{{-- Raw output (unescaped) --}}
{!! $html !!}

{{-- Conditionals --}}
@if($user->isAdmin())
    <span>Admin</span>
@elseif($user->isMod())
    <span>Moderator</span>
@else
    <span>User</span>
@endif

{{-- Loops --}}
@foreach($posts as $post)
    <h2>{{ $post->title }}</h2>
@empty
    <p>No posts found.</p>
@endforeach

{{-- Layout --}}
@extends('layouts.app')
@section('content')
    <h1>My Page</h1>
@endsection

{{-- Components --}}
<x-alert type="success" :message="$msg" />
\`\`\`

## Validation
\`\`\`php
$request->validate([
    'title' => 'required|string|max:255',
    'body' => 'required|string',
    'email' => 'required|email|unique:users',
    'age' => 'nullable|integer|min:0|max:150',
    'tags' => 'array',
    'tags.*' => 'string|max:50',
]);
\`\`\`

## Middleware
\`\`\`php
// app/Http/Middleware/EnsureAdmin.php
class EnsureAdmin {
    public function handle(Request $request, Closure $next) {
        if (!$request->user()?->is_admin) {
            abort(403, 'Unauthorized');
        }
        return $next($request);
    }
}
\`\`\``,
    },
  ],
  questions: [
    {
      id: 'php-q1',
      question: 'What is the difference between include and require in PHP?',
      answer:
        'Both include and require insert the contents of another PHP file. The difference is that **require** stops the script with a fatal error if the file is not found, while **include** only shows a warning and continues. Use require for files your app cannot work without, and include for optional files.',
      difficulty: 'easy',
    },
    {
      id: 'php-q2',
      question: 'Explain the difference between == and === in PHP.',
      answer:
        'The **==** operator compares values with type conversion, so `"1" == 1` is true. The **===** operator compares both value and type without conversion, so `"1" === 1` is false. Always use === to avoid unexpected type-related bugs.',
      difficulty: 'easy',
    },
    {
      id: 'php-q3',
      question: 'What are the differences between sessions and cookies in PHP?',
      answer:
        '**Cookies** are stored in the browser and sent with every request. They have a ~4KB size limit and can be tampered with. **Sessions** store data on the server with only a session ID cookie on the client. Sessions are more secure for sensitive data like login state. Use cookies for preferences like theme or language, and sessions for authentication and user-specific data.',
      difficulty: 'medium',
    },
    {
      id: 'php-q4',
      question: 'How do you prevent SQL injection in PHP?',
      answer:
        'Never put user input directly into SQL queries. Use **prepared statements** with PDO or MySQLi, where you write placeholders in the query and pass values separately. The database driver handles escaping automatically, making injection impossible. For example: `$stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email"); $stmt->execute(["email" => $email]);`',
      difficulty: 'medium',
    },
    {
      id: 'php-q5',
      question: 'Explain interfaces vs abstract classes vs traits in PHP.',
      answer:
        '**Interfaces** define method signatures with no implementation — a class can implement multiple interfaces. **Abstract classes** can have both implemented and unimplemented methods, but a class can only extend one. **Traits** let you share reusable methods across unrelated classes. Use interfaces for contracts, abstract classes for shared base behavior, and traits for utility methods that cut across class hierarchies.',
      difficulty: 'hard',
    },
    {
      id: 'php-q6',
      question: 'What are the major new features in PHP 8.0 and 8.1?',
      answer:
        '**PHP 8.0** introduced named arguments, match expressions, constructor promotion, union types, the nullsafe operator (?->), and JIT compilation. **PHP 8.1** added enums, readonly properties, fibers for async, and intersection types. These features make PHP code more concise and type-safe.',
      difficulty: 'medium',
    },
    {
      id: 'php-q7',
      question: 'What are the advantages and trade-offs of Laravel vs raw PHP?',
      answer:
        'Laravel provides built-in routing, ORM (Eloquent), authentication, templating (Blade), queues, and security features out of the box, making development much faster. The trade-offs are performance overhead from framework bootstrapping, a learning curve for its conventions, and it can be overkill for very simple scripts. Use Laravel for medium-to-large apps and raw PHP or micro-frameworks for simple tasks.',
      difficulty: 'hard',
    },
    {
      id: 'php-q8',
      question: 'What is PHP and what is it used for?',
      answer:
        '**PHP** (PHP: Hypertext Preprocessor) is a server-side scripting language designed for web development. It runs on the server, generates HTML, and sends it to the browser. It powers a large portion of the web, including WordPress, Laravel, and many other frameworks and CMS platforms.',
      difficulty: 'easy',
    },
    {
      id: 'php-q9',
      question: 'What are PHP data types?',
      answer:
        'PHP has several data types: **scalar types** (string, int, float, bool), **compound types** (array, object), and **special types** (null, resource). PHP is dynamically typed, so variables don\'t need a type declaration, but you can use type hints in function signatures for safety.',
      difficulty: 'easy',
    },
    {
      id: 'php-q10',
      question: 'What is the difference between echo and print in PHP?',
      answer:
        'Both **echo** and **print** output text, but echo is slightly faster because it has no return value. Print always returns 1, so it can be used in expressions. Echo can also take multiple comma-separated arguments. In practice, most developers just use echo.',
      difficulty: 'easy',
    },
    {
      id: 'php-q11',
      question: 'What are PHP arrays?',
      answer:
        'PHP arrays are ordered maps that can hold multiple values. There are three types: **indexed arrays** (numeric keys), **associative arrays** (string keys), and **multidimensional arrays** (arrays inside arrays). You create them with the `[]` syntax or the `array()` function.',
      difficulty: 'easy',
    },
    {
      id: 'php-q12',
      question: 'What is a PHP function?',
      answer:
        'A function is a reusable block of code that performs a specific task. You define it with the `function` keyword, give it a name, and optionally accept parameters and return a value. PHP has thousands of built-in functions and also lets you create your own custom functions.',
      difficulty: 'easy',
    },
    {
      id: 'php-q13',
      question: 'What are superglobals in PHP?',
      answer:
        '**Superglobals** are built-in arrays available in every scope without needing the `global` keyword. Common ones include `$_GET` (URL parameters), `$_POST` (form data), `$_SESSION` (session data), `$_COOKIE` (cookies), `$_SERVER` (server info), and `$_FILES` (uploaded files).',
      difficulty: 'easy',
    },
    {
      id: 'php-q14',
      question: 'What is PDO in PHP?',
      answer:
        '**PDO** (PHP Data Objects) is a database access layer that provides a consistent interface for working with different databases like MySQL, PostgreSQL, and SQLite. It supports prepared statements for security and makes it easy to switch between databases without rewriting your queries.',
      difficulty: 'easy',
    },
    {
      id: 'php-q15',
      question: 'What is Composer in PHP?',
      answer:
        '**Composer** is PHP\'s dependency manager. It lets you declare the libraries your project depends on in a `composer.json` file and installs them into a `vendor` directory. It also provides an autoloader so you can use classes without manual require statements. It is similar to npm for JavaScript.',
      difficulty: 'easy',
    },
    {
      id: 'php-q16',
      question: 'What is the MVC pattern?',
      answer:
        '**MVC** stands for Model-View-Controller. The **Model** handles data and business logic, the **View** handles the display/UI, and the **Controller** handles user input and coordinates between the Model and View. Most PHP frameworks like Laravel, Symfony, and CodeIgniter follow this pattern to keep code organized and maintainable.',
      difficulty: 'medium',
    },
    {
      id: 'php-q17',
      question: 'What are PHP namespaces?',
      answer:
        '**Namespaces** organize code and prevent naming conflicts between classes, functions, or constants. They work like folders for your code. You declare a namespace at the top of a file with `namespace App\\Models;` and use classes from other namespaces with the `use` keyword. Composer\'s autoloading relies heavily on namespaces.',
      difficulty: 'medium',
    },
    {
      id: 'php-q18',
      question: 'What is middleware in Laravel?',
      answer:
        '**Middleware** is a layer that filters HTTP requests before they reach your route or controller. It is commonly used for authentication checks, logging, CORS headers, and rate limiting. You can apply middleware to specific routes or groups of routes. Laravel includes built-in middleware like `auth` and `throttle`, and you can create your own.',
      difficulty: 'medium',
    },
    {
      id: 'php-q19',
      question: 'What are PHP magic methods?',
      answer:
        '**Magic methods** are special methods starting with double underscores that PHP calls automatically in certain situations. Common ones include `__construct()` (called when creating an object), `__destruct()` (called when an object is destroyed), `__get()` and `__set()` (called when accessing undefined properties), and `__toString()` (called when an object is used as a string).',
      difficulty: 'medium',
    },
    {
      id: 'php-q20',
      question: 'What is Eloquent ORM?',
      answer:
        '**Eloquent** is Laravel\'s built-in ORM (Object-Relational Mapping) that lets you interact with your database using PHP classes instead of writing raw SQL. Each database table has a corresponding Model class. Eloquent supports relationships (hasMany, belongsTo), query scopes, eager loading, and migrations for managing database schema changes.',
      difficulty: 'medium',
    },
  ],
};
